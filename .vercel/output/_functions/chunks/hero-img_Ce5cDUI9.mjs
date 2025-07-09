const HeroImg = new Proxy({"src":"/_astro/hero-img.DuIiaDOc.png","width":1652,"height":1652,"format":"png"}, {
						get(target, name, receiver) {
							if (name === 'clone') {
								return structuredClone(target);
							}
							if (name === 'fsPath') {
								return "C:/Users/ahamm/OneDrive/Escritorio/Ismail/Proyectos WEB/Personal Projects/TheCubeWorld/src/assets/Header/hero-img.png";
							}
							
							return target[name];
						}
					});

export { HeroImg as H };
