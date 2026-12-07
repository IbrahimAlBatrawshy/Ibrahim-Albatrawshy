export const dropFallSeconds = 0.68;

const vertexSource = `
  attribute vec2 position;
  varying vec2 uv;

  void main() {
    uv = position * vec2(0.5, -0.5) + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const fragmentSource = `
  precision mediump float;
  varying vec2 uv;
  uniform sampler2D blossoms;
  uniform vec2 cropSize;
  uniform vec2 cropOrigin;
  uniform float age;
  uniform float scrollProgress;
  uniform float impactY;

  vec2 ripple(vec2 point, vec2 origin, float radius, float decay) {
    vec2 p = (point - origin) * vec2(1.0, 2.2);
    float angle = atan(p.y, p.x + 0.0001);
    float distance = length(p) + 0.013 * sin(angle * 5.0 + radius * 10.0);
    float behind = radius - distance;
    float envelope = exp(-abs(behind - 0.13) * 8.0) * smoothstep(-0.045, 0.028, behind) * decay;
    float phase = behind * 54.0 + sin(angle * 3.0) * 0.24;
    return vec2(cos(phase), sin(phase)) * envelope;
  }

  void main() {
    vec2 impact = vec2(0.5, impactY);
    float time = max(age - ${dropFallSeconds}, 0.0);
    float splash = step(${dropFallSeconds}, age) * (1.0 - smoothstep(2.0, 4.8, time));
    vec2 initial = ripple(uv, impact, 0.036 + 0.58 * time, splash);

    vec2 moving = vec2(0.5 + 0.10 * sin(scrollProgress * 5.3), mix(impactY, 0.84, scrollProgress));
    float flow = smoothstep(0.0, 0.09, scrollProgress) * (1.0 - smoothstep(0.94, 1.0, scrollProgress));
    vec2 trailing = ripple(uv, moving, 0.43 + 0.58 * scrollProgress, flow * 0.86);
    vec2 wave = initial + trailing;
    vec2 direction = normalize(uv - mix(impact, moving, flow) + vec2(0.0001));
    vec2 sampleUV = clamp(uv + direction * vec2(0.014, 0.011) * wave.x, 0.002, 0.998);
    vec3 color = texture2D(blossoms, cropOrigin + sampleUV * cropSize).rgb;
    float highlight = pow(max(wave.y, 0.0), 2.0) * 0.58;
    color = mix(color, vec3(0.87, 0.99, 0.95), clamp(highlight, 0.0, 0.62));
    color -= max(-wave.x, 0.0) * vec3(0.12, 0.10, 0.09);
    gl_FragColor = vec4(color, 1.0);
  }
`;

function compile(gl, type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
    gl.deleteShader(shader);
    return null;
}

export function createWaterRenderer(canvas, image) {
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
    if (!gl) return null;

    const vertex = compile(gl, gl.VERTEX_SHADER, vertexSource);
    const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
    const program = gl.createProgram();
    if (vertex && fragment) {
        gl.attachShader(program, vertex);
        gl.attachShader(program, fragment);
        gl.linkProgram(program);
    }
    if (vertex) gl.deleteShader(vertex);
    if (fragment) gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        gl.deleteProgram(program);
        return null;
    }

    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'position');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);

    const cropSize = gl.getUniformLocation(program, 'cropSize');
    const cropOrigin = gl.getUniformLocation(program, 'cropOrigin');
    const age = gl.getUniformLocation(program, 'age');
    const progress = gl.getUniformLocation(program, 'scrollProgress');
    const impact = gl.getUniformLocation(program, 'impactY');
    const imageAspect = image.naturalWidth / image.naturalHeight;

    return {
        draw(seconds, scrollProgress, impactY) {
            if (gl.isContextLost() || !canvas.clientWidth || !canvas.clientHeight) return false;
            const scale = Math.min(1, 1300 / canvas.clientWidth, 900 / canvas.clientHeight);
            const width = Math.round(canvas.clientWidth * scale);
            const height = Math.round(canvas.clientHeight * scale);
            if (canvas.width !== width || canvas.height !== height) {
                canvas.width = width;
                canvas.height = height;
                gl.viewport(0, 0, width, height);
            }
            const aspect = width / height;
            const cropWidth = Math.min(1, aspect / imageAspect);
            const cropHeight = Math.min(1, imageAspect / aspect);
            gl.uniform2f(cropSize, cropWidth, cropHeight);
            gl.uniform2f(cropOrigin, (1 - cropWidth) * 0.46, (1 - cropHeight) * 0.5);
            gl.uniform1f(age, seconds);
            gl.uniform1f(progress, scrollProgress);
            gl.uniform1f(impact, impactY);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
            return true;
        },
        destroy() {
            gl.deleteTexture(texture);
            gl.deleteBuffer(buffer);
            gl.deleteProgram(program);
        },
    };
}
