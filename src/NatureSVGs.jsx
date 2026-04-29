// Minimalist ink-wash SVG illustrations

export const ReedsSVG = ({ opacity = 1 }) => (
       <svg
              viewBox="0 0 200 260"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ opacity }}>
              {/* Water ripples */}
              <ellipse
                     cx="100"
                     cy="230"
                     rx="70"
                     ry="8"
                     stroke="currentColor"
                     strokeWidth="0.8"
                     strokeOpacity="0.3"
                     fill="none"
              />
              <ellipse
                     cx="100"
                     cy="235"
                     rx="50"
                     ry="5"
                     stroke="currentColor"
                     strokeWidth="0.6"
                     strokeOpacity="0.2"
                     fill="none"
              />
              {/* Reed stems */}
              <path
                     d="M55 240 Q52 180 58 120 Q60 80 55 40"
                     stroke="currentColor"
                     strokeWidth="1.5"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.75"
              />
              <path
                     d="M75 245 Q74 190 78 140 Q80 100 76 55"
                     stroke="currentColor"
                     strokeWidth="1.8"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.8"
              />
              <path
                     d="M100 248 Q98 195 102 145 Q104 105 100 60"
                     stroke="currentColor"
                     strokeWidth="2"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.85"
              />
              <path
                     d="M125 245 Q124 192 128 142 Q130 102 126 58"
                     stroke="currentColor"
                     strokeWidth="1.8"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.8"
              />
              <path
                     d="M148 240 Q146 185 150 135 Q152 95 148 48"
                     stroke="currentColor"
                     strokeWidth="1.5"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.7"
              />
              {/* Reed heads - elongated brushstroke ovals */}
              <ellipse
                     cx="55"
                     cy="38"
                     rx="5"
                     ry="18"
                     fill="currentColor"
                     fillOpacity="0.5"
                     transform="rotate(-5 55 38)"
              />
              <ellipse
                     cx="76"
                     cy="52"
                     rx="6"
                     ry="20"
                     fill="currentColor"
                     fillOpacity="0.55"
                     transform="rotate(3 76 52)"
              />
              <ellipse
                     cx="100"
                     cy="57"
                     rx="7"
                     ry="22"
                     fill="currentColor"
                     fillOpacity="0.6"
              />
              <ellipse
                     cx="126"
                     cy="54"
                     rx="6"
                     ry="20"
                     fill="currentColor"
                     fillOpacity="0.55"
                     transform="rotate(-3 126 54)"
              />
              <ellipse
                     cx="148"
                     cy="44"
                     rx="5"
                     ry="18"
                     fill="currentColor"
                     fillOpacity="0.5"
                     transform="rotate(5 148 44)"
              />
              {/* Leaves */}
              <path
                     d="M78 100 Q65 88 60 72"
                     stroke="currentColor"
                     strokeWidth="1"
                     fill="none"
                     strokeOpacity="0.5"
              />
              <path
                     d="M102 115 Q118 100 122 85"
                     stroke="currentColor"
                     strokeWidth="1"
                     fill="none"
                     strokeOpacity="0.5"
              />
              <path
                     d="M126 110 Q112 95 108 78"
                     stroke="currentColor"
                     strokeWidth="0.8"
                     fill="none"
                     strokeOpacity="0.4"
              />
              {/* Frost dots */}
              {[45, 63, 82, 98, 115, 132, 152, 168].map((x, i) => (
                     <circle
                            key={i}
                            cx={x}
                            cy={200 + (i % 3) * 8}
                            r="1.5"
                            fill="currentColor"
                            fillOpacity="0.15"
                     />
              ))}
       </svg>
);

export const OspreysSVG = ({ opacity = 1 }) => (
       <svg
              viewBox="0 0 200 260"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ opacity }}>
              {/* River */}
              <path
                     d="M0 200 Q50 192 100 198 Q150 204 200 196"
                     stroke="currentColor"
                     strokeWidth="1"
                     fill="none"
                     strokeOpacity="0.25"
              />
              <path
                     d="M0 210 Q50 205 100 208 Q150 212 200 206"
                     stroke="currentColor"
                     strokeWidth="0.8"
                     fill="none"
                     strokeOpacity="0.2"
              />
              <path
                     d="M0 218 Q60 214 100 216 Q145 219 200 214"
                     stroke="currentColor"
                     strokeWidth="0.6"
                     fill="none"
                     strokeOpacity="0.15"
              />
              {/* River isle / sandbar */}
              <ellipse
                     cx="100"
                     cy="205"
                     rx="45"
                     ry="10"
                     fill="currentColor"
                     fillOpacity="0.08"
              />
              {/* Left osprey - in flight */}
              <path
                     d="M55 120 Q65 115 75 118 Q85 121 78 126 Q70 131 60 128 Z"
                     fill="currentColor"
                     fillOpacity="0.7"
              />
              <path
                     d="M40 118 Q55 108 75 118 Q55 125 40 122 Z"
                     fill="currentColor"
                     fillOpacity="0.55"
              />
              <path
                     d="M75 118 Q90 112 105 116 Q90 122 75 122 Z"
                     fill="currentColor"
                     fillOpacity="0.5"
              />
              {/* Head */}
              <ellipse
                     cx="60"
                     cy="116"
                     rx="7"
                     ry="5"
                     fill="currentColor"
                     fillOpacity="0.8"
                     transform="rotate(-10 60 116)"
              />
              {/* Beak */}
              <path
                     d="M54 114 L48 112 L52 116"
                     fill="currentColor"
                     fillOpacity="0.8"
              />
              {/* Right osprey - perched */}
              <ellipse
                     cx="138"
                     cy="168"
                     rx="8"
                     ry="12"
                     fill="currentColor"
                     fillOpacity="0.65"
              />
              <ellipse
                     cx="136"
                     cy="156"
                     rx="6"
                     ry="5"
                     fill="currentColor"
                     fillOpacity="0.75"
              />
              <path
                     d="M130 154 L124 151 L128 155"
                     fill="currentColor"
                     fillOpacity="0.75"
              />
              {/* Perch / branch */}
              <path
                     d="M118 178 Q138 174 158 178"
                     stroke="currentColor"
                     strokeWidth="2"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.5"
              />
              <path
                     d="M138 178 L135 195 M138 178 L142 196"
                     stroke="currentColor"
                     strokeWidth="1.5"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.4"
              />
              {/* Call lines */}
              <path
                     d="M122 152 Q115 148 112 144"
                     stroke="currentColor"
                     strokeWidth="0.8"
                     fill="none"
                     strokeOpacity="0.4"
                     strokeDasharray="2 2"
              />
              <path
                     d="M120 156 Q112 154 108 152"
                     stroke="currentColor"
                     strokeWidth="0.6"
                     fill="none"
                     strokeOpacity="0.3"
                     strokeDasharray="2 2"
              />
              {/* Distant mountains */}
              <path
                     d="M0 175 Q30 155 60 170 Q90 155 120 165 Q150 150 180 162 L200 158 L200 180 L0 180 Z"
                     fill="currentColor"
                     fillOpacity="0.05"
              />
       </svg>
);

export const PlumSVG = ({ opacity = 1 }) => (
       <svg
              viewBox="0 0 200 260"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ opacity }}>
              {/* Branch */}
              <path
                     d="M100 260 Q98 220 95 185 Q92 155 88 120 Q85 95 90 70 Q94 50 100 30"
                     stroke="currentColor"
                     strokeWidth="2.5"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.7"
              />
              <path
                     d="M95 155 Q75 135 55 125 Q40 118 25 120"
                     stroke="currentColor"
                     strokeWidth="1.8"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.6"
              />
              <path
                     d="M90 110 Q112 90 130 80 Q148 70 168 72"
                     stroke="currentColor"
                     strokeWidth="1.8"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.6"
              />
              <path
                     d="M92 180 Q70 175 50 180 Q35 184 22 188"
                     stroke="currentColor"
                     strokeWidth="1.5"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.5"
              />
              {/* Plums on branch - some remaining */}
              {/* Blossom 1 */}
              {[0, 72, 144, 216, 288].map((a, i) => (
                     <ellipse
                            key={i}
                            cx={88 + 14 * Math.cos((a * Math.PI) / 180)}
                            cy={68 + 14 * Math.sin((a * Math.PI) / 180)}
                            rx="6"
                            ry="6"
                            fill="currentColor"
                            fillOpacity="0.45"
                     />
              ))}
              <circle
                     cx="88"
                     cy="68"
                     r="4"
                     fill="currentColor"
                     fillOpacity="0.3"
              />
              {/* Blossom 2 */}
              {[0, 72, 144, 216, 288].map((a, i) => (
                     <ellipse
                            key={i}
                            cx={140 + 12 * Math.cos((a * Math.PI) / 180)}
                            cy={78 + 12 * Math.sin((a * Math.PI) / 180)}
                            rx="5.5"
                            ry="5.5"
                            fill="currentColor"
                            fillOpacity="0.4"
                     />
              ))}
              <circle
                     cx="140"
                     cy="78"
                     r="3.5"
                     fill="currentColor"
                     fillOpacity="0.25"
              />
              {/* Blossom 3 */}
              {[0, 72, 144, 216, 288].map((a, i) => (
                     <ellipse
                            key={i}
                            cx={42 + 11 * Math.cos((a * Math.PI) / 180)}
                            cy={124 + 11 * Math.sin((a * Math.PI) / 180)}
                            rx="5"
                            ry="5"
                            fill="currentColor"
                            fillOpacity="0.4"
                     />
              ))}
              {/* Fallen plums */}
              <ellipse
                     cx="60"
                     cy="248"
                     rx="8"
                     ry="7"
                     fill="currentColor"
                     fillOpacity="0.35"
              />
              <ellipse
                     cx="85"
                     cy="255"
                     rx="7"
                     ry="6"
                     fill="currentColor"
                     fillOpacity="0.3"
              />
              <ellipse
                     cx="130"
                     cy="252"
                     rx="6"
                     ry="5"
                     fill="currentColor"
                     fillOpacity="0.25"
              />
              {/* Small dots — remaining fruit */}
              <circle
                     cx="95"
                     cy="130"
                     r="5"
                     fill="currentColor"
                     fillOpacity="0.5"
              />
              <circle
                     cx="115"
                     cy="145"
                     r="4.5"
                     fill="currentColor"
                     fillOpacity="0.45"
              />
              <circle
                     cx="55"
                     cy="140"
                     r="4"
                     fill="currentColor"
                     fillOpacity="0.4"
              />
              {/* Ground */}
              <path
                     d="M20 258 Q100 252 180 258"
                     stroke="currentColor"
                     strokeWidth="0.8"
                     fill="none"
                     strokeOpacity="0.2"
              />
       </svg>
);

export const CicadaSVG = ({ opacity = 1 }) => (
       <svg
              viewBox="0 0 200 260"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ opacity }}>
              {/* Architectural hall — simplified lines */}
              <path
                     d="M20 220 L100 180 L180 220"
                     stroke="currentColor"
                     strokeWidth="1.2"
                     fill="none"
                     strokeOpacity="0.3"
              />
              <path
                     d="M30 220 L30 260 M170 220 L170 260"
                     stroke="currentColor"
                     strokeWidth="1"
                     fill="none"
                     strokeOpacity="0.25"
              />
              <path
                     d="M30 240 L170 240"
                     stroke="currentColor"
                     strokeWidth="0.8"
                     fill="none"
                     strokeOpacity="0.2"
              />
              {/* Floor */}
              <path
                     d="M0 255 L200 255"
                     stroke="currentColor"
                     strokeWidth="1"
                     fill="none"
                     strokeOpacity="0.2"
              />
              {/* Cicada body */}
              <ellipse
                     cx="100"
                     cy="120"
                     rx="12"
                     ry="22"
                     fill="currentColor"
                     fillOpacity="0.7"
              />
              <ellipse
                     cx="100"
                     cy="105"
                     rx="8"
                     ry="8"
                     fill="currentColor"
                     fillOpacity="0.75"
              />
              {/* Eyes */}
              <circle
                     cx="95"
                     cy="103"
                     r="2"
                     fill="currentColor"
                     fillOpacity="0.9"
              />
              <circle
                     cx="105"
                     cy="103"
                     r="2"
                     fill="currentColor"
                     fillOpacity="0.9"
              />
              {/* Wings */}
              <path
                     d="M100 108 Q75 95 62 110 Q70 128 100 122 Z"
                     fill="currentColor"
                     fillOpacity="0.2"
                     stroke="currentColor"
                     strokeWidth="0.8"
                     strokeOpacity="0.5"
              />
              <path
                     d="M100 108 Q125 95 138 110 Q130 128 100 122 Z"
                     fill="currentColor"
                     fillOpacity="0.2"
                     stroke="currentColor"
                     strokeWidth="0.8"
                     strokeOpacity="0.5"
              />
              <path
                     d="M100 112 Q80 105 68 118 Q76 132 100 128 Z"
                     fill="currentColor"
                     fillOpacity="0.12"
                     stroke="currentColor"
                     strokeWidth="0.6"
                     strokeOpacity="0.35"
              />
              <path
                     d="M100 112 Q120 105 132 118 Q124 132 100 128 Z"
                     fill="currentColor"
                     fillOpacity="0.12"
                     stroke="currentColor"
                     strokeWidth="0.6"
                     strokeOpacity="0.35"
              />
              {/* Wing veins */}
              <path
                     d="M100 108 Q82 100 72 108"
                     stroke="currentColor"
                     strokeWidth="0.5"
                     fill="none"
                     strokeOpacity="0.3"
              />
              <path
                     d="M100 114 Q80 108 70 116"
                     stroke="currentColor"
                     strokeWidth="0.4"
                     fill="none"
                     strokeOpacity="0.25"
              />
              <path
                     d="M100 108 Q118 100 128 108"
                     stroke="currentColor"
                     strokeWidth="0.5"
                     fill="none"
                     strokeOpacity="0.3"
              />
              {/* Sound waves */}
              <path
                     d="M52 115 Q45 112 42 108 Q45 104 52 105"
                     stroke="currentColor"
                     strokeWidth="1"
                     fill="none"
                     strokeOpacity="0.3"
                     strokeDasharray="3 2"
              />
              <path
                     d="M44 118 Q33 114 28 108 Q33 102 44 104"
                     stroke="currentColor"
                     strokeWidth="0.8"
                     fill="none"
                     strokeOpacity="0.2"
                     strokeDasharray="3 2"
              />
              <path
                     d="M148 115 Q155 112 158 108 Q155 104 148 105"
                     stroke="currentColor"
                     strokeWidth="1"
                     fill="none"
                     strokeOpacity="0.3"
                     strokeDasharray="3 2"
              />
              <path
                     d="M156 118 Q167 114 172 108 Q167 102 156 104"
                     stroke="currentColor"
                     strokeWidth="0.8"
                     fill="none"
                     strokeOpacity="0.2"
                     strokeDasharray="3 2"
              />
              {/* Moon through window */}
              <circle
                     cx="100"
                     cy="52"
                     r="22"
                     stroke="currentColor"
                     strokeWidth="0.8"
                     fill="currentColor"
                     fillOpacity="0.06"
                     strokeOpacity="0.2"
              />
              <path
                     d="M30 28 L30 155 M170 28 L170 155"
                     stroke="currentColor"
                     strokeWidth="0.6"
                     fill="none"
                     strokeOpacity="0.12"
              />
       </svg>
);

export const PeachSVG = ({ opacity = 1 }) => (
       <svg
              viewBox="0 0 200 260"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ opacity }}>
              {/* Main branch */}
              <path
                     d="M100 260 Q102 230 98 195 Q96 165 100 140 Q104 115 100 80"
                     stroke="currentColor"
                     strokeWidth="2.5"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.65"
              />
              {/* Side branches */}
              <path
                     d="M100 165 Q122 150 142 148 Q158 146 172 150"
                     stroke="currentColor"
                     strokeWidth="1.8"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.55"
              />
              <path
                     d="M100 140 Q78 122 58 118 Q42 115 28 118"
                     stroke="currentColor"
                     strokeWidth="1.8"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.55"
              />
              <path
                     d="M100 115 Q118 95 135 88 Q150 82 165 84"
                     stroke="currentColor"
                     strokeWidth="1.5"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.5"
              />
              {/* Peach blossoms — 5-petal */}
              {[
                     [65, 108],
                     [148, 142],
                     [138, 82],
                     [42, 118],
                     [165, 80],
                     [100, 72],
                     [175, 148],
              ].map(([cx, cy], idx) => (
                     <g key={idx}>
                            {[0, 72, 144, 216, 288].map((a, i) => (
                                   <ellipse
                                          key={i}
                                          cx={cx + 9 * Math.cos((a * Math.PI) / 180)}
                                          cy={cy + 9 * Math.sin((a * Math.PI) / 180)}
                                          rx="5.5"
                                          ry="4.5"
                                          fill="currentColor"
                                          fillOpacity={0.3 + idx * 0.03}
                                          transform={`rotate(${a} ${cx + 9 * Math.cos((a * Math.PI) / 180)} ${cy + 9 * Math.sin((a * Math.PI) / 180)})`}
                                   />
                            ))}
                            <circle
                                   cx={cx}
                                   cy={cy}
                                   r="3.5"
                                   fill="currentColor"
                                   fillOpacity="0.5"
                            />
                            {/* Stamens */}
                            {[0, 60, 120, 180, 240, 300].map((a, i) => (
                                   <line
                                          key={i}
                                          x1={cx}
                                          y1={cy}
                                          x2={cx + 6 * Math.cos((a * Math.PI) / 180)}
                                          y2={cy + 6 * Math.sin((a * Math.PI) / 180)}
                                          stroke="currentColor"
                                          strokeWidth="0.5"
                                          strokeOpacity="0.4"
                                   />
                            ))}
                     </g>
              ))}
              {/* Petals scattered on ground */}
              <ellipse
                     cx="45"
                     cy="250"
                     rx="7"
                     ry="4"
                     fill="currentColor"
                     fillOpacity="0.2"
                     transform="rotate(-20 45 250)"
              />
              <ellipse
                     cx="80"
                     cy="258"
                     rx="6"
                     ry="3.5"
                     fill="currentColor"
                     fillOpacity="0.18"
                     transform="rotate(10 80 258)"
              />
              <ellipse
                     cx="130"
                     cy="253"
                     rx="6"
                     ry="3.5"
                     fill="currentColor"
                     fillOpacity="0.18"
                     transform="rotate(-15 130 253)"
              />
              {/* Ground */}
              <path
                     d="M15 260 Q100 254 185 260"
                     stroke="currentColor"
                     strokeWidth="0.8"
                     fill="none"
                     strokeOpacity="0.2"
              />
       </svg>
);

export const WindSVG = ({ opacity = 1 }) => (
       <svg
              viewBox="0 0 200 260"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ opacity }}>
              {/* Valley silhouette */}
              <path
                     d="M0 200 Q40 155 80 180 Q100 190 120 175 Q155 155 200 170 L200 260 L0 260 Z"
                     fill="currentColor"
                     fillOpacity="0.06"
              />
              {/* Wind curves — flowing, asymmetric */}
              <path
                     d="M0 90 Q35 75 70 88 Q100 98 130 82 Q160 68 200 78"
                     stroke="currentColor"
                     strokeWidth="1.5"
                     fill="none"
                     strokeOpacity="0.4"
                     strokeLinecap="round"
              />
              <path
                     d="M0 108 Q40 92 82 106 Q112 116 145 100 Q168 90 200 98"
                     stroke="currentColor"
                     strokeWidth="1.2"
                     fill="none"
                     strokeOpacity="0.35"
                     strokeLinecap="round"
              />
              <path
                     d="M0 126 Q45 110 88 124 Q118 134 152 118 Q175 108 200 116"
                     stroke="currentColor"
                     strokeWidth="1"
                     fill="none"
                     strokeOpacity="0.3"
                     strokeLinecap="round"
              />
              <path
                     d="M0 142 Q38 130 78 140 Q108 148 140 135 Q168 124 200 132"
                     stroke="currentColor"
                     strokeWidth="0.8"
                     fill="none"
                     strokeOpacity="0.25"
                     strokeLinecap="round"
              />
              <path
                     d="M0 72 Q30 58 62 72 Q88 83 118 68 Q148 55 200 62"
                     stroke="currentColor"
                     strokeWidth="1"
                     fill="none"
                     strokeOpacity="0.3"
                     strokeLinecap="round"
              />
              {/* Leaves / debris carried on wind */}
              {[
                     [40, 85, -30],
                     [90, 96, 15],
                     [148, 78, -20],
                     [55, 112, 25],
                     [130, 106, -35],
                     [175, 100, 10],
                     [30, 130, -15],
                     [105, 124, 30],
                     [160, 118, -10],
              ].map(([x, y, r], i) => (
                     <ellipse
                            key={i}
                            cx={x}
                            cy={y}
                            rx="5"
                            ry="3"
                            fill="currentColor"
                            fillOpacity="0.35"
                            transform={`rotate(${r} ${x} ${y})`}
                     />
              ))}
              {/* Rain drops — diagonal */}
              {[
                     [25, 55],
                     [55, 42],
                     [85, 60],
                     [115, 48],
                     [145, 58],
                     [175, 45],
                     [15, 75],
                     [45, 165],
                     [170, 160],
              ].map(([x, y], i) => (
                     <line
                            key={i}
                            x1={x}
                            y1={y}
                            x2={x - 6}
                            y2={y + 14}
                            stroke="currentColor"
                            strokeWidth="0.7"
                            strokeOpacity="0.2"
                            strokeLinecap="round"
                     />
              ))}
              {/* Cloud — ink wash */}
              <ellipse
                     cx="100"
                     cy="30"
                     rx="50"
                     ry="18"
                     fill="currentColor"
                     fillOpacity="0.07"
              />
              <ellipse
                     cx="70"
                     cy="28"
                     rx="28"
                     ry="14"
                     fill="currentColor"
                     fillOpacity="0.05"
              />
              <ellipse
                     cx="130"
                     cy="26"
                     rx="32"
                     ry="12"
                     fill="currentColor"
                     fillOpacity="0.05"
              />
       </svg>
);

export const MoonSVG = ({ opacity = 1 }) => (
       <svg
              viewBox="0 0 200 260"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ opacity }}>
              {/* Stars */}
              {[
                     [28, 35],
                     [170, 22],
                     [50, 68],
                     [148, 52],
                     [82, 18],
                     [118, 62],
                     [165, 80],
                     [35, 90],
              ].map(([x, y], i) => (
                     <circle
                            key={i}
                            cx={x}
                            cy={y}
                            r={i % 3 === 0 ? 2 : 1.2}
                            fill="currentColor"
                            fillOpacity={0.2 + i * 0.02}
                     />
              ))}
              {/* Moon outer glow rings */}
              <circle
                     cx="100"
                     cy="108"
                     r="62"
                     fill="currentColor"
                     fillOpacity="0.03"
              />
              <circle
                     cx="100"
                     cy="108"
                     r="52"
                     fill="currentColor"
                     fillOpacity="0.03"
              />
              {/* Moon disc */}
              <circle
                     cx="100"
                     cy="108"
                     r="40"
                     fill="currentColor"
                     fillOpacity="0.10"
                     stroke="currentColor"
                     strokeWidth="0.7"
                     strokeOpacity="0.25"
              />
              {/* Surface texture */}
              <circle
                     cx="86"
                     cy="96"
                     r="9"
                     stroke="currentColor"
                     strokeWidth="0.4"
                     strokeOpacity="0.12"
                     fill="none"
              />
              <circle
                     cx="114"
                     cy="118"
                     r="6"
                     stroke="currentColor"
                     strokeWidth="0.4"
                     strokeOpacity="0.10"
                     fill="none"
              />
              <circle
                     cx="98"
                     cy="120"
                     r="4"
                     stroke="currentColor"
                     strokeWidth="0.3"
                     strokeOpacity="0.08"
                     fill="none"
              />
              {/* Mist bands */}
              <path
                     d="M15 165 Q100 154 185 165"
                     stroke="currentColor"
                     strokeWidth="10"
                     fill="none"
                     strokeOpacity="0.03"
                     strokeLinecap="round"
              />
              <path
                     d="M5 180 Q100 168 195 180"
                     stroke="currentColor"
                     strokeWidth="14"
                     fill="none"
                     strokeOpacity="0.025"
                     strokeLinecap="round"
              />
              {/* Water ripple reflection below */}
              <path
                     d="M68 222 Q100 216 132 222"
                     stroke="currentColor"
                     strokeWidth="0.8"
                     fill="none"
                     strokeOpacity="0.22"
              />
              <path
                     d="M78 230 Q100 225 122 230"
                     stroke="currentColor"
                     strokeWidth="0.6"
                     fill="none"
                     strokeOpacity="0.16"
              />
              <path
                     d="M62 238 Q100 233 138 238"
                     stroke="currentColor"
                     strokeWidth="0.5"
                     fill="none"
                     strokeOpacity="0.12"
              />
              <ellipse
                     cx="100"
                     cy="228"
                     rx="36"
                     ry="8"
                     fill="currentColor"
                     fillOpacity="0.04"
              />
       </svg>
);

export const GeeseSVG = ({ opacity = 1 }) => (
       <svg
              viewBox="0 0 200 260"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ opacity }}>
              {/* Distant mountain silhouette */}
              <path
                     d="M0 205 Q28 182 55 198 Q82 178 110 192 Q140 170 168 185 L200 178 L200 260 L0 260 Z"
                     fill="currentColor"
                     fillOpacity="0.05"
              />
              {/* Sky haze */}
              <path
                     d="M0 155 Q100 148 200 155"
                     stroke="currentColor"
                     strokeWidth="0.5"
                     fill="none"
                     strokeOpacity="0.12"
              />
              {/* Lead goose */}
              <path
                     d="M100 72 Q112 67 124 70 Q116 77 100 76 Z"
                     fill="currentColor"
                     fillOpacity="0.72"
              />
              <path
                     d="M86 70 Q100 63 124 70 Q100 75 86 73 Z"
                     fill="currentColor"
                     fillOpacity="0.58"
              />
              <ellipse
                     cx="103"
                     cy="67"
                     rx="6.5"
                     ry="4.5"
                     fill="currentColor"
                     fillOpacity="0.8"
                     transform="rotate(-18 103 67)"
              />
              <path
                     d="M98 64 L93 62 L96 66"
                     fill="currentColor"
                     fillOpacity="0.7"
              />
              {/* Left-wing geese */}
              {[
                     [75, 90],
                     [52, 110],
                     [30, 130],
              ].map(([x, y], i) => (
                     <g key={`l${i}`}>
                            <path
                                   d={`M${x} ${y} Q${x + 9} ${y - 4} ${x + 18} ${y - 1} Q${x + 11} ${y + 6} ${x} ${y + 4} Z`}
                                   fill="currentColor"
                                   fillOpacity={0.65 - i * 0.06}
                            />
                            <path
                                   d={`M${x - 12} ${y - 1} Q${x} ${y - 8} ${x + 18} ${y - 1} Q${x} ${y + 3} ${x - 12} ${y + 2} Z`}
                                   fill="currentColor"
                                   fillOpacity={0.5 - i * 0.05}
                            />
                            <ellipse
                                   cx={x + 2}
                                   cy={y - 4}
                                   rx="5"
                                   ry="3.5"
                                   fill="currentColor"
                                   fillOpacity={0.72 - i * 0.05}
                                   transform={`rotate(-15 ${x + 2} ${y - 4})`}
                            />
                     </g>
              ))}
              {/* Right-wing geese */}
              {[
                     [125, 90],
                     [148, 110],
                     [170, 130],
              ].map(([x, y], i) => (
                     <g key={`r${i}`}>
                            <path
                                   d={`M${x} ${y} Q${x - 9} ${y - 4} ${x - 18} ${y - 1} Q${x - 11} ${y + 6} ${x} ${y + 4} Z`}
                                   fill="currentColor"
                                   fillOpacity={0.65 - i * 0.06}
                            />
                            <path
                                   d={`M${x + 12} ${y - 1} Q${x} ${y - 8} ${x - 18} ${y - 1} Q${x} ${y + 3} ${x + 12} ${y + 2} Z`}
                                   fill="currentColor"
                                   fillOpacity={0.5 - i * 0.05}
                            />
                            <ellipse
                                   cx={x - 2}
                                   cy={y - 4}
                                   rx="5"
                                   ry="3.5"
                                   fill="currentColor"
                                   fillOpacity={0.72 - i * 0.05}
                                   transform={`rotate(15 ${x - 2} ${y - 4})`}
                            />
                     </g>
              ))}
              {/* Horizon wind lines */}
              <path
                     d="M0 42 Q55 36 110 42 Q155 48 200 38"
                     stroke="currentColor"
                     strokeWidth="0.6"
                     fill="none"
                     strokeOpacity="0.14"
                     strokeLinecap="round"
              />
              <path
                     d="M0 160 Q70 154 130 160 Q165 164 200 156"
                     stroke="currentColor"
                     strokeWidth="0.5"
                     fill="none"
                     strokeOpacity="0.1"
                     strokeLinecap="round"
              />
       </svg>
);

export const LotusSVG = ({ opacity = 1 }) => (
       <svg
              viewBox="0 0 200 260"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ opacity }}>
              {/* Water surface */}
              <path
                     d="M0 208 Q100 198 200 208"
                     stroke="currentColor"
                     strokeWidth="0.8"
                     fill="none"
                     strokeOpacity="0.22"
              />
              <path
                     d="M0 218 Q100 210 200 218"
                     stroke="currentColor"
                     strokeWidth="0.6"
                     fill="none"
                     strokeOpacity="0.16"
              />
              <path
                     d="M0 228 Q100 222 200 228"
                     stroke="currentColor"
                     strokeWidth="0.4"
                     fill="none"
                     strokeOpacity="0.10"
              />
              {/* Lily pads */}
              <ellipse
                     cx="58"
                     cy="215"
                     rx="30"
                     ry="10"
                     fill="currentColor"
                     fillOpacity="0.12"
              />
              <path
                     d="M58 205 L58 215"
                     stroke="currentColor"
                     strokeWidth="0.8"
                     strokeOpacity="0.2"
              />
              <ellipse
                     cx="150"
                     cy="220"
                     rx="24"
                     ry="8"
                     fill="currentColor"
                     fillOpacity="0.10"
              />
              <path
                     d="M150 212 L150 220"
                     stroke="currentColor"
                     strokeWidth="0.8"
                     strokeOpacity="0.18"
              />
              {/* Small bud on side stem */}
              <path
                     d="M72 210 Q68 185 64 160"
                     stroke="currentColor"
                     strokeWidth="1.2"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.4"
              />
              <ellipse
                     cx="64"
                     cy="148"
                     rx="6"
                     ry="14"
                     fill="currentColor"
                     fillOpacity="0.3"
              />
              {/* Main stem */}
              <path
                     d="M100 210 Q98 182 100 148"
                     stroke="currentColor"
                     strokeWidth="1.8"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.5"
              />
              {/* Outer petals (5) */}
              {[0, 72, 144, 216, 288].map((a, i) => {
                     const rad = (a * Math.PI) / 180;
                     return (
                            <ellipse
                                   key={`op${i}`}
                                   cx={100 + 26 * Math.sin(rad)}
                                   cy={120 - 26 * Math.cos(rad)}
                                   rx="9"
                                   ry="20"
                                   fill="currentColor"
                                   fillOpacity="0.22"
                                   transform={`rotate(${a} ${100 + 26 * Math.sin(rad)} ${120 - 26 * Math.cos(rad)})`}
                            />
                     );
              })}
              {/* Inner petals (5, rotated 36°) */}
              {[36, 108, 180, 252, 324].map((a, i) => {
                     const rad = (a * Math.PI) / 180;
                     return (
                            <ellipse
                                   key={`ip${i}`}
                                   cx={100 + 16 * Math.sin(rad)}
                                   cy={118 - 16 * Math.cos(rad)}
                                   rx="7.5"
                                   ry="17"
                                   fill="currentColor"
                                   fillOpacity="0.32"
                                   transform={`rotate(${a} ${100 + 16 * Math.sin(rad)} ${118 - 16 * Math.cos(rad)})`}
                            />
                     );
              })}
              {/* Center */}
              <circle
                     cx="100"
                     cy="112"
                     r="9"
                     fill="currentColor"
                     fillOpacity="0.4"
              />
              <circle
                     cx="100"
                     cy="112"
                     r="5"
                     fill="currentColor"
                     fillOpacity="0.25"
              />
              {/* Stamen dots */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => {
                     const rad = (a * Math.PI) / 180;
                     return (
                            <circle
                                   key={`s${i}`}
                                   cx={100 + 7 * Math.cos(rad)}
                                   cy={112 + 7 * Math.sin(rad)}
                                   r="1.2"
                                   fill="currentColor"
                                   fillOpacity="0.5"
                            />
                     );
              })}
       </svg>
);

export const MountainSVG = ({ opacity = 1 }) => (
       <svg
              viewBox="0 0 200 260"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ opacity }}>
              {/* Far mountains — lightest */}
              <path
                     d="M0 190 Q25 152 50 170 Q75 145 100 162 Q130 138 160 155 Q180 142 200 150 L200 260 L0 260 Z"
                     fill="currentColor"
                     fillOpacity="0.05"
              />
              {/* Mid mountains */}
              <path
                     d="M0 210 Q20 168 45 185 Q68 158 95 178 Q118 155 145 172 Q168 152 200 165 L200 260 L0 260 Z"
                     fill="currentColor"
                     fillOpacity="0.08"
              />
              {/* Near mountain — main peak */}
              <path
                     d="M0 240 Q30 195 60 215 Q80 190 100 205 Q118 185 140 200 Q162 215 200 205 L200 260 L0 260 Z"
                     fill="currentColor"
                     fillOpacity="0.13"
              />
              {/* Craggy peak top */}
              <path
                     d="M72 205 Q85 175 92 185 Q96 170 100 175 Q105 162 112 178 Q118 168 128 185"
                     stroke="currentColor"
                     strokeWidth="1.2"
                     fill="none"
                     strokeOpacity="0.4"
                     strokeLinecap="round"
                     strokeLinejoin="round"
              />
              {/* Cliff face lines */}
              <path
                     d="M85 190 Q83 200 82 215"
                     stroke="currentColor"
                     strokeWidth="0.8"
                     fill="none"
                     strokeOpacity="0.2"
                     strokeLinecap="round"
              />
              <path
                     d="M112 182 Q114 195 116 210"
                     stroke="currentColor"
                     strokeWidth="0.8"
                     fill="none"
                     strokeOpacity="0.18"
                     strokeLinecap="round"
              />
              {/* Mist bands across mountains */}
              <path
                     d="M0 188 Q100 180 200 188"
                     stroke="currentColor"
                     strokeWidth="14"
                     fill="none"
                     strokeOpacity="0.04"
                     strokeLinecap="round"
              />
              <path
                     d="M0 205 Q100 198 200 205"
                     stroke="currentColor"
                     strokeWidth="10"
                     fill="none"
                     strokeOpacity="0.04"
                     strokeLinecap="round"
              />
              {/* Pine silhouettes on slopes */}
              {[
                     [42, 198],
                     [55, 192],
                     [148, 196],
                     [162, 202],
              ].map(([x, y], i) => (
                     <g key={i}>
                            <path
                                   d={`M${x} ${y} L${x - 6} ${y + 12} L${x + 6} ${y + 12} Z`}
                                   fill="currentColor"
                                   fillOpacity="0.25"
                            />
                            <path
                                   d={`M${x} ${y + 5} L${x - 7} ${y + 16} L${x + 7} ${y + 16} Z`}
                                   fill="currentColor"
                                   fillOpacity="0.2"
                            />
                            <line
                                   x1={x}
                                   y1={y + 16}
                                   x2={x}
                                   y2={y + 22}
                                   stroke="currentColor"
                                   strokeWidth="1.2"
                                   strokeOpacity="0.3"
                            />
                     </g>
              ))}
              {/* Sun/moon peeking above far peak */}
              <circle
                     cx="100"
                     cy="60"
                     r="18"
                     fill="currentColor"
                     fillOpacity="0.06"
                     stroke="currentColor"
                     strokeWidth="0.6"
                     strokeOpacity="0.18"
              />
              {/* Sky streaks */}
              <path
                     d="M20 40 Q80 34 140 40"
                     stroke="currentColor"
                     strokeWidth="0.5"
                     fill="none"
                     strokeOpacity="0.12"
              />
              <path
                     d="M50 52 Q100 47 155 52"
                     stroke="currentColor"
                     strokeWidth="0.4"
                     fill="none"
                     strokeOpacity="0.1"
              />
       </svg>
);

// New nature SVGs
export const BambooSVG = ({ opacity = 1 }) => (
       <svg
              viewBox="0 0 200 260"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ opacity }}>
              {/* Bamboo stalks */}
              <path
                     d="M85 260 Q83 220 85 180 Q87 140 85 100 Q83 60 85 20"
                     stroke="currentColor"
                     strokeWidth="3"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.7"
              />
              <path
                     d="M115 260 Q117 220 115 180 Q113 140 115 100 Q117 60 115 20"
                     stroke="currentColor"
                     strokeWidth="2.8"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.75"
              />
              <path
                     d="M100 260 Q98 220 100 180 Q102 140 100 100 Q98 60 100 20"
                     stroke="currentColor"
                     strokeWidth="3.2"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.8"
              />
              {/* Joint rings */}
              {[60, 100, 140, 180, 220].map((y, i) => (
                     <ellipse
                            key={i}
                            cx="100"
                            cy={y}
                            rx="12"
                            ry="2"
                            fill="currentColor"
                            fillOpacity="0.6"
                     />
              ))}
              {[55, 95, 135, 175, 215].map((y, i) => (
                     <ellipse
                            key={`l${i}`}
                            cx="85"
                            cy={y}
                            rx="10"
                            ry="1.8"
                            fill="currentColor"
                            fillOpacity="0.55"
                     />
              ))}
              {[65, 105, 145, 185, 225].map((y, i) => (
                     <ellipse
                            key={`r${i}`}
                            cx="115"
                            cy={y}
                            rx="10"
                            ry="1.8"
                            fill="currentColor"
                            fillOpacity="0.55"
                     />
              ))}
              {/* Leaves */}
              {[
                     [75, 45, -25],
                     [125, 35, 20],
                     [70, 85, -30],
                     [130, 75, 25],
                     [78, 125, -20],
                     [122, 115, 15],
                     [72, 165, -35],
                     [128, 155, 30],
                     [80, 205, -25],
                     [120, 195, 20],
              ].map(([x, y, r], i) => (
                     <ellipse
                            key={i}
                            cx={x}
                            cy={y}
                            rx="18"
                            ry="8"
                            fill="currentColor"
                            fillOpacity="0.4"
                            transform={`rotate(${r} ${x} ${y})`}
                     />
              ))}
              {/* Small shoots */}
              <path
                     d="M95 250 Q93 235 95 220"
                     stroke="currentColor"
                     strokeWidth="1.5"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.5"
              />
              <ellipse
                     cx="95"
                     cy="215"
                     rx="4"
                     ry="8"
                     fill="currentColor"
                     fillOpacity="0.3"
              />
       </svg>
);

export const PineSVG = ({ opacity = 1 }) => (
       <svg
              viewBox="0 0 200 260"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ opacity }}>
              {/* Main trunk */}
              <path
                     d="M100 260 Q98 220 100 180 Q102 140 100 100 Q98 60 100 20"
                     stroke="currentColor"
                     strokeWidth="3.5"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.7"
              />
              {/* Bark texture lines */}
              <path
                     d="M95 240 Q97 220 95 200"
                     stroke="currentColor"
                     strokeWidth="0.8"
                     strokeOpacity="0.3"
              />
              <path
                     d="M105 230 Q103 210 105 190"
                     stroke="currentColor"
                     strokeWidth="0.8"
                     strokeOpacity="0.3"
              />
              {/* Lower branches */}
              <path
                     d="M100 180 Q75 170 50 175"
                     stroke="currentColor"
                     strokeWidth="2.5"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.6"
              />
              <path
                     d="M100 180 Q125 170 150 175"
                     stroke="currentColor"
                     strokeWidth="2.5"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.6"
              />
              {/* Middle branches */}
              <path
                     d="M100 140 Q70 125 40 135"
                     stroke="currentColor"
                     strokeWidth="2.2"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.65"
              />
              <path
                     d="M100 140 Q130 125 160 135"
                     stroke="currentColor"
                     strokeWidth="2.2"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.65"
              />
              {/* Upper branches */}
              <path
                     d="M100 100 Q65 80 30 95"
                     stroke="currentColor"
                     strokeWidth="2"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.7"
              />
              <path
                     d="M100 100 Q135 80 170 95"
                     stroke="currentColor"
                     strokeWidth="2"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.7"
              />
              {/* Pine needles - layered triangles */}
              {/* Lower level */}
              <path
                     d="M50 175 L75 165 L100 180 L125 165 L150 175 L125 185 L100 180 L75 185 Z"
                     fill="currentColor"
                     fillOpacity="0.35"
              />
              {/* Middle level */}
              <path
                     d="M40 135 L70 120 L100 140 L130 120 L160 135 L130 150 L100 140 L70 150 Z"
                     fill="currentColor"
                     fillOpacity="0.4"
              />
              {/* Upper level */}
              <path
                     d="M30 95 L65 75 L100 100 L135 75 L170 95 L135 115 L100 100 L65 115 Z"
                     fill="currentColor"
                     fillOpacity="0.45"
              />
              {/* Top cluster */}
              <path
                     d="M20 55 L60 35 L100 60 L140 35 L180 55 L140 75 L100 60 L60 75 Z"
                     fill="currentColor"
                     fillOpacity="0.5"
              />
              {/* Pine cones */}
              <ellipse
                     cx="85"
                     cy="170"
                     rx="3"
                     ry="6"
                     fill="currentColor"
                     fillOpacity="0.6"
              />
              <ellipse
                     cx="115"
                     cy="172"
                     rx="3"
                     ry="6"
                     fill="currentColor"
                     fillOpacity="0.6"
              />
              <ellipse
                     cx="75"
                     cy="130"
                     rx="2.5"
                     ry="5"
                     fill="currentColor"
                     fillOpacity="0.55"
              />
              <ellipse
                     cx="125"
                     cy="132"
                     rx="2.5"
                     ry="5"
                     fill="currentColor"
                     fillOpacity="0.55"
              />
       </svg>
);

export const OrchidSVG = ({ opacity = 1 }) => (
       <svg
              viewBox="0 0 200 260"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ opacity }}>
              {/* Stem */}
              <path
                     d="M100 260 Q98 220 100 180 Q102 140 100 100 Q98 60 100 20"
                     stroke="currentColor"
                     strokeWidth="2"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.6"
              />
              {/* Leaves */}
              <ellipse
                     cx="85"
                     cy="200"
                     rx="25"
                     ry="8"
                     fill="currentColor"
                     fillOpacity="0.3"
                     transform="rotate(-20 85 200)"
              />
              <ellipse
                     cx="115"
                     cy="195"
                     rx="22"
                     ry="7"
                     fill="currentColor"
                     fillOpacity="0.3"
                     transform="rotate(25 115 195)"
              />
              <ellipse
                     cx="90"
                     cy="160"
                     rx="20"
                     ry="6"
                     fill="currentColor"
                     fillOpacity="0.28"
                     transform="rotate(-15 90 160)"
              />
              <ellipse
                     cx="110"
                     cy="155"
                     rx="18"
                     ry="5.5"
                     fill="currentColor"
                     fillOpacity="0.28"
                     transform="rotate(20 110 155)"
              />
              {/* Main flower */}
              {/* Sepals */}
              <ellipse
                     cx="100"
                     cy="85"
                     rx="8"
                     ry="18"
                     fill="currentColor"
                     fillOpacity="0.35"
                     transform="rotate(0 100 85)"
              />
              <ellipse
                     cx="100"
                     cy="85"
                     rx="7"
                     ry="16"
                     fill="currentColor"
                     fillOpacity="0.35"
                     transform="rotate(72 100 85)"
              />
              <ellipse
                     cx="100"
                     cy="85"
                     rx="7"
                     ry="16"
                     fill="currentColor"
                     fillOpacity="0.35"
                     transform="rotate(144 100 85)"
              />
              {/* Petals */}
              <ellipse
                     cx="100"
                     cy="75"
                     rx="6"
                     ry="14"
                     fill="currentColor"
                     fillOpacity="0.45"
                     transform="rotate(36 100 75)"
              />
              <ellipse
                     cx="100"
                     cy="75"
                     rx="6"
                     ry="14"
                     fill="currentColor"
                     fillOpacity="0.45"
                     transform="rotate(108 100 75)"
              />
              {/* Lip */}
              <ellipse
                     cx="100"
                     cy="95"
                     rx="5"
                     ry="12"
                     fill="currentColor"
                     fillOpacity="0.5"
                     transform="rotate(0 100 95)"
              />
              {/* Center details */}
              <circle
                     cx="100"
                     cy="80"
                     r="4"
                     fill="currentColor"
                     fillOpacity="0.6"
              />
              <circle
                     cx="100"
                     cy="80"
                     r="2"
                     fill="currentColor"
                     fillOpacity="0.4"
              />
              {/* Buds */}
              <ellipse
                     cx="95"
                     cy="110"
                     rx="4"
                     ry="8"
                     fill="currentColor"
                     fillOpacity="0.4"
              />
              <ellipse
                     cx="105"
                     cy="115"
                     rx="3.5"
                     ry="7"
                     fill="currentColor"
                     fillOpacity="0.35"
              />
              {/* Small flowers on side stems */}
              <path
                     d="M88 130 Q85 115 88 100"
                     stroke="currentColor"
                     strokeWidth="1"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.4"
              />
              <circle
                     cx="88"
                     cy="95"
                     r="3"
                     fill="currentColor"
                     fillOpacity="0.4"
              />
              <path
                     d="M112 135 Q115 120 112 105"
                     stroke="currentColor"
                     strokeWidth="1"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.4"
              />
              <circle
                     cx="112"
                     cy="100"
                     r="2.5"
                     fill="currentColor"
                     fillOpacity="0.35"
              />
       </svg>
);

export const ChrysanthemumSVG = ({ opacity = 1 }) => (
       <svg
              viewBox="0 0 200 260"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ opacity }}>
              {/* Stem */}
              <path
                     d="M100 260 Q98 220 100 180 Q102 140 100 100 Q98 60 100 20"
                     stroke="currentColor"
                     strokeWidth="2.5"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.6"
              />
              {/* Leaves */}
              <ellipse
                     cx="85"
                     cy="200"
                     rx="18"
                     ry="6"
                     fill="currentColor"
                     fillOpacity="0.3"
                     transform="rotate(-30 85 200)"
              />
              <ellipse
                     cx="115"
                     cy="190"
                     rx="16"
                     ry="5"
                     fill="currentColor"
                     fillOpacity="0.3"
                     transform="rotate(35 115 190)"
              />
              <ellipse
                     cx="90"
                     cy="150"
                     rx="14"
                     ry="4.5"
                     fill="currentColor"
                     fillOpacity="0.28"
                     transform="rotate(-25 90 150)"
              />
              <ellipse
                     cx="110"
                     cy="145"
                     rx="12"
                     ry="4"
                     fill="currentColor"
                     fillOpacity="0.28"
                     transform="rotate(30 110 145)"
              />
              {/* Main flower - layered petals */}
              {/* Outer ring */}
              {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((a, i) => {
                     const rad = (a * Math.PI) / 180;
                     return (
                            <ellipse
                                   key={`o${i}`}
                                   cx={100 + 18 * Math.cos(rad)}
                                   cy={80 + 18 * Math.sin(rad)}
                                   rx="4"
                                   ry="12"
                                   fill="currentColor"
                                   fillOpacity="0.35"
                                   transform={`rotate(${a + 90} ${100 + 18 * Math.cos(rad)} ${80 + 18 * Math.sin(rad)})`}
                            />
                     );
              })}
              {/* Middle ring */}
              {[20, 60, 100, 140, 180, 220, 260, 300, 340].map((a, i) => {
                     const rad = (a * Math.PI) / 180;
                     return (
                            <ellipse
                                   key={`m${i}`}
                                   cx={100 + 12 * Math.cos(rad)}
                                   cy={78 + 12 * Math.sin(rad)}
                                   rx="3.5"
                                   ry="10"
                                   fill="currentColor"
                                   fillOpacity="0.45"
                                   transform={`rotate(${a + 90} ${100 + 12 * Math.cos(rad)} ${78 + 12 * Math.sin(rad)})`}
                            />
                     );
              })}
              {/* Inner ring */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => {
                     const rad = (a * Math.PI) / 180;
                     return (
                            <ellipse
                                   key={`i${i}`}
                                   cx={100 + 6 * Math.cos(rad)}
                                   cy={76 + 6 * Math.sin(rad)}
                                   rx="3"
                                   ry="8"
                                   fill="currentColor"
                                   fillOpacity="0.55"
                                   transform={`rotate(${a + 90} ${100 + 6 * Math.cos(rad)} ${76 + 6 * Math.sin(rad)})`}
                            />
                     );
              })}
              {/* Center */}
              <circle
                     cx="100"
                     cy="78"
                     r="6"
                     fill="currentColor"
                     fillOpacity="0.6"
              />
              <circle
                     cx="100"
                     cy="78"
                     r="3"
                     fill="currentColor"
                     fillOpacity="0.4"
              />
              {/* Buds */}
              <ellipse
                     cx="95"
                     cy="110"
                     rx="4"
                     ry="8"
                     fill="currentColor"
                     fillOpacity="0.4"
              />
              <ellipse
                     cx="105"
                     cy="115"
                     rx="3.5"
                     ry="7"
                     fill="currentColor"
                     fillOpacity="0.35"
              />
              {/* Small side flowers */}
              <circle
                     cx="88"
                     cy="95"
                     r="4"
                     fill="currentColor"
                     fillOpacity="0.4"
              />
              <circle
                     cx="112"
                     cy="100"
                     r="3.5"
                     fill="currentColor"
                     fillOpacity="0.35"
              />
       </svg>
);

export const WillowSVG = ({ opacity = 1 }) => (
       <svg
              viewBox="0 0 200 260"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ opacity }}>
              {/* Main trunk */}
              <path
                     d="M100 260 Q102 220 98 180 Q96 140 100 100 Q104 60 100 20"
                     stroke="currentColor"
                     strokeWidth="3"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.7"
              />
              {/* Curving branches */}
              <path
                     d="M100 160 Q120 140 140 130 Q160 120 180 125"
                     stroke="currentColor"
                     strokeWidth="2.5"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.6"
              />
              <path
                     d="M100 140 Q85 120 70 110 Q55 100 40 105"
                     stroke="currentColor"
                     strokeWidth="2.5"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.6"
              />
              <path
                     d="M100 120 Q130 100 155 90 Q175 85 190 88"
                     stroke="currentColor"
                     strokeWidth="2.2"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.65"
              />
              <path
                     d="M100 100 Q75 80 50 70 Q30 65 15 68"
                     stroke="currentColor"
                     strokeWidth="2.2"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.65"
              />
              <path
                     d="M100 80 Q115 60 135 50 Q155 45 170 48"
                     stroke="currentColor"
                     strokeWidth="2"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.7"
              />
              <path
                     d="M100 60 Q80 40 60 30 Q40 25 25 28"
                     stroke="currentColor"
                     strokeWidth="2"
                     strokeLinecap="round"
                     fill="none"
                     strokeOpacity="0.7"
              />
              {/* Leaves - long and narrow */}
              {[
                     [145, 125, -45],
                     [175, 120, -30],
                     [185, 85, -50],
                     [165, 45, -35],
                     [55, 105, 40],
                     [25, 100, 25],
                     [15, 68, 45],
                     [35, 28, 30],
                     [130, 85, -40],
                     [150, 55, -25],
                     [70, 65, 35],
                     [50, 35, 20],
                     [110, 45, -15],
                     [90, 25, 10],
              ].map(([x, y, r], i) => (
                     <ellipse
                            key={i}
                            cx={x}
                            cy={y}
                            rx="12"
                            ry="4"
                            fill="currentColor"
                            fillOpacity={0.35 + (i % 3) * 0.05}
                            transform={`rotate(${r} ${x} ${y})`}
                     />
              ))}
              {/* Catkins (willow flowers) */}
              {[
                     [142, 132],
                     [172, 127],
                     [182, 92],
                     [162, 52],
                     [58, 112],
                     [28, 107],
                     [18, 75],
                     [38, 35],
              ].map(([x, y], i) => (
                     <ellipse
                            key={i}
                            cx={x}
                            cy={y}
                            rx="3"
                            ry="8"
                            fill="currentColor"
                            fillOpacity="0.5"
                     />
              ))}
              {/* Ground */}
              <path
                     d="M10 258 Q100 252 190 258"
                     stroke="currentColor"
                     strokeWidth="0.8"
                     fill="none"
                     strokeOpacity="0.2"
              />
       </svg>
);

export const SpaceSVG = ({ opacity = 1 }) => (
       <svg
              viewBox="0 0 200 260"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ opacity }}>
              {/* Stars */}
              <circle
                     cx="30"
                     cy="40"
                     r="1"
                     fill="currentColor"
                     opacity="0.8"
              />
              <circle
                     cx="80"
                     cy="60"
                     r="1.5"
                     fill="currentColor"
                     opacity="0.6"
              />
              <circle
                     cx="150"
                     cy="30"
                     r="1"
                     fill="currentColor"
                     opacity="0.9"
              />
              <circle
                     cx="120"
                     cy="90"
                     r="1.2"
                     fill="currentColor"
                     opacity="0.7"
              />
              <circle
                     cx="50"
                     cy="120"
                     r="1"
                     fill="currentColor"
                     opacity="0.8"
              />
              <circle
                     cx="170"
                     cy="100"
                     r="1.5"
                     fill="currentColor"
                     opacity="0.5"
              />
              <circle
                     cx="20"
                     cy="160"
                     r="1"
                     fill="currentColor"
                     opacity="0.9"
              />
              <circle
                     cx="100"
                     cy="140"
                     r="1.2"
                     fill="currentColor"
                     opacity="0.6"
              />
              <circle
                     cx="180"
                     cy="180"
                     r="1"
                     fill="currentColor"
                     opacity="0.7"
              />
              <circle
                     cx="60"
                     cy="200"
                     r="1.5"
                     fill="currentColor"
                     opacity="0.8"
              />
              <circle
                     cx="140"
                     cy="220"
                     r="1"
                     fill="currentColor"
                     opacity="0.6"
              />
              {/* Planet */}
              <circle
                     cx="100"
                     cy="180"
                     r="25"
                     fill="currentColor"
                     opacity="0.3"
              />
              <circle
                     cx="100"
                     cy="180"
                     r="20"
                     stroke="currentColor"
                     strokeWidth="1"
                     fill="none"
                     opacity="0.5"
              />
              {/* Rings */}
              <ellipse
                     cx="100"
                     cy="180"
                     rx="35"
                     ry="5"
                     stroke="currentColor"
                     strokeWidth="0.8"
                     fill="none"
                     opacity="0.4"
              />
              <ellipse
                     cx="100"
                     cy="180"
                     rx="40"
                     ry="6"
                     stroke="currentColor"
                     strokeWidth="0.6"
                     fill="none"
                     opacity="0.3"
              />
       </svg>
);

// eslint-disable-next-line react-refresh/only-export-components
export const SVG_MAP = {
       reeds: ReedsSVG,
       ospreys: OspreysSVG,
       plum: PlumSVG,
       cicada: CicadaSVG,
       peach: PeachSVG,
       wind: WindSVG,
       moon: MoonSVG,
       geese: GeeseSVG,
       lotus: LotusSVG,
       mountain: MountainSVG,
       bamboo: BambooSVG,
       pine: PineSVG,
       orchid: OrchidSVG,
       chrysanthemum: ChrysanthemumSVG,
       willow: WillowSVG,
       space: SpaceSVG,
};
