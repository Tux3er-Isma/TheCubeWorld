const day = new Proxy({"src":"/_astro/day.DSjUkCXs.png","width":359,"height":342,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Choose/day.png";
							}
							
							return target[name];
						}
					});

const fusion = new Proxy({"src":"/_astro/fusion.DfMOlNPv.png","width":360,"height":342,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Choose/fusion.png";
							}
							
							return target[name];
						}
					});

const font = new Proxy({"src":"/_astro/font.CX9qIB3q.png","width":359,"height":342,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Choose/font.png";
							}
							
							return target[name];
						}
					});

export { font as a, day as d, fusion as f };
