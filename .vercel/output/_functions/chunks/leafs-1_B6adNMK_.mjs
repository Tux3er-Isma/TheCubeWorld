const Leaf1 = new Proxy({"src":"/_astro/leafs-1.D74Y75bJ.png","width":1426,"height":512,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Restaurants/Map/r-1/leafs-1.png";
							}
							
							return target[name];
						}
					});

export { Leaf1 as L };
