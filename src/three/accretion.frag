// Screen coordinates in shadow radii. The secondary image of the disk
// wraps over and under the shadow, while the near side crosses in front.
varying vec2 screen;
uniform vec2 extent;
uniform float time;
uniform sampler2D dust;

float hash(vec2 p) {
  vec3 q = fract(p.xyx * vec3(.1031,.1030,.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

// The supplied ring texture supplies turbulence at three scales. Differential
// rotation stretches it along the orbit without changing the shadow.
float plasma(float radius, float angle) {
  float u = angle * .159155 + time * .033 / (1. + radius * 1.8);
  float v = radius * .72;
  float cloud = texture2D(dust, vec2(u*3., v*.63+.29)).r;
  float shear = v + .014*cloud + .003*sin(31.*u+13.*v);
  float streak = texture2D(dust, vec2(u*7., shear+.18)).r;
  float grain = texture2D(dust, vec2(u*17., shear*3.1)).r;
  return .17 + cloud*.37 + streak*streak*1.55 + grain*.43;
}

void main() {
  vec2 p = screen * extent;
  p = mat2(.997,-.077,.077,.997) * p;
  float r = length(p);
  float a = atan(p.y,p.x);
  float edge = r-1.;
  float x = abs(p.x);
  float beam = 1. - .34 * p.x / sqrt(.41 + p.x*p.x);
  float top = smoothstep(-.12,.12,p.y);
  float width = mix(.19,.48,top);
  float h = edge / width;
  float outside = smoothstep(-.006,.004,edge);
  float arc = plasma(max(h,0.),a);
  float lensed = outside * (1.-smoothstep(.04,1.1,h)) *
    (.48 + 1.55*exp(-abs(h-.23)*4.)) * arc * mix(.5,1.,top);
  float photon = 3.2*exp(-abs(edge)*180.) + .65*exp(-abs(edge)*24.);
  float halo = .28*exp(-abs(edge)*2.9) + .14*exp(-abs(edge)*8.);

  // Near disk: a shallow ellipse bent towards the lower photon orbit.
  float bend = .14 + .15 / (1.+p.x*p.x);
  float y = p.y + bend;
  float depth = .14 + .026*x;
  float d = y / depth;
  float radial = length(vec2(.68*p.x, 2.3 + max(d,-.94)*1.75));
  float gas = plasma(radial*.54,atan(2.3+d*1.75,p.x));
  float falloff = 1. / (1. + .09*x*x);
  float band = exp(-abs(d)*1.7) * 2.35 + .55*exp(-abs(d+.39)*4.);
  float disk = falloff * (band * gas + .32*exp(-abs(d)*.63));
  disk *= 1. - .55*smoothstep(.72,1.5,-d);
  float flare = .21*exp(-abs(y)*2.) + .16*exp(-abs(p.y)*9.);
  float light = (lensed + photon + halo + disk + flare * mix(.12,1.,outside)) * beam;
  light *= (1. - smoothstep(1.9, 3.85, r)) * (1. - smoothstep(.8, 1., abs(screen.y)));
  vec3 rgb = 1.-exp(-vec3(1.64,.79,.34)*pow(light,1.66));
  rgb += .032 * (hash(gl_FragCoord.xy)-.5) * min(light*3.,1.);
  float alpha = max(max(rgb.r,rgb.g),rgb.b);
  gl_FragColor = vec4(rgb, alpha);
}
