import { Link } from "react-router-dom";
import { useLoading } from "@/App";
import { useEffect } from "react";

import "./style.sass";
import Scroll from "@/components/Scroll";

import ic_cv from "@/assets/images/ic-cv.png";
import ic_linkedin from "@/assets/images/ic-linkedin.png";
import ic_github from "@/assets/images/ic-github.png";
import ic_behance from "@/assets/images/ic-behance.png";
import ic_email from "@/assets/images/ic-email.png";

const Home = () => {
	const { setIsLoading } = useLoading();

	useEffect(() => {
		const timer = setTimeout(() => {
			setIsLoading(false);
		}, 1800);

		return () => {
			clearTimeout(timer);
		};
	}, [setIsLoading]);
	return (
		<div className="home page page-shell">
			<div className="page-container p-4">
				<div className="relative scroll-box h-full overflow-y-scroll scrollbar-hidden">
					<div className="intro-box h-full flex flex-col justify-center align-center py-0 px-4 md:px-6 lg:px-20 text-theme-red font-bold leading-tight">
						<h1 className="text-3xl md:text-4xl mb-12 leading-normal">
							Hi!
							<br /> 我是Jopei
						</h1>
						<h2 className="text-lg md:text-2xl mb-18 md:leading-10">
							七年開發經驗，對技術充滿好奇的
							<span className="text-theme-blue">前端工程師</span>
							<br />
							喜歡把靜態的點子，打造成能實際互動的網頁作品。
						</h2>
						<h3 className="text-lg md:text-2xl text-left lg:text-right">很高興認識你!</h3>
						<Scroll />
					</div>
					<div className="info-box flex flex-col justify-center align-center pt-30 px-4 md:px-6 lg:px-20 font-bold leading-tight">
						<h2 className="text-theme-brown text-2xl mb-18 text-center">關於我</h2>
						<p className="text-theme-red md:w-[80%] m-auto mb-60 md:mb-25 leading-normal text-center">
							我擅長使用 React 與 Vue 打造順暢的 SPA 網站與互動體驗。將構想轉化為使用者能實際感受並享受的互動體驗，是我作為前端工程師最樂在其中的事情！
							<br />
							<br />
							從串接複雜的 API 邏輯、優化網頁載入效能，到透過 Figma 還原設計稿的互動細節，讓不同裝置上的使用者都能有順手、舒服的瀏覽體驗！
						</p>
						<h2 className="text-theme-brown text-2xl mb-18 text-center">技術棧</h2>
						<ul className="text-theme-red flex flex-wrap justify-center items-center gap-4 md:w-[80%] m-auto mb-60 md:mb-25">
							<li className="stack-item border rounded-4xl py-2.5 md:py-1.5 px-4 md:px-3">React</li>
							<li className="stack-item border rounded-4xl py-2.5 md:py-1.5 px-4 md:px-3">Vue</li>
							<li className="stack-item border rounded-4xl py-2.5 md:py-1.5 px-4 md:px-3">Vuex</li>
							<li className="stack-item border rounded-4xl py-2.5 md:py-1.5 px-4 md:px-3">Vite</li>
							<li className="stack-item border rounded-4xl py-2.5 md:py-1.5 px-4 md:px-3">JavaScript</li>
							<li className="stack-item border rounded-4xl py-2.5 md:py-1.5 px-4 md:px-3">TypeScript</li>
							<li className="stack-item border rounded-4xl py-2.5 md:py-1.5 px-4 md:px-3">RESTful API</li>
							<li className="stack-item border rounded-4xl py-2.5 md:py-1.5 px-4 md:px-3">GraphQL</li>
							<li className="stack-item border rounded-4xl py-2.5 md:py-1.5 px-4 md:px-3">HTML5</li>
							<li className="stack-item border rounded-4xl py-2.5 md:py-1.5 px-4 md:px-3">CSS3</li>
							<li className="stack-item border rounded-4xl py-2.5 md:py-1.5 px-4 md:px-3">SASS</li>
							<li className="stack-item border rounded-4xl py-2.5 md:py-1.5 px-4 md:px-3">Tailwind CSS</li>
							<li className="stack-item border rounded-4xl py-2.5 md:py-1.5 px-4 md:px-3">Vitest</li>
							<li className="stack-item border rounded-4xl py-2.5 md:py-1.5 px-4 md:px-3">React Testing Library</li>
							<li className="stack-item border rounded-4xl py-2.5 md:py-1.5 px-4 md:px-3">CI/CD</li>
							<li className="stack-item border rounded-4xl py-2.5 md:py-1.5 px-4 md:px-3">Git/GitHub</li>
						</ul>
						<h2 className="text-theme-brown  text-2xl mb-18 text-center">專案展示</h2>
						<p className="text-theme-red mb-60 md:mb-25 leading-normal text-center">
							點
							<Link className="mx-2 underline font-extrabold" to="/projects">
								這裡
							</Link>
							逛逛我的作品，或直接按上面那顆按鈕也行！ ↗️
						</p>
					</div>
					<div className="social-box h-full  flex flex-col justify-center align-center px-4 md:px-6 lg:px-20 text-theme-brown font-bold leading-tight">
						<h2 className="text-theme-brown text-2xl mb-18 text-center">還可以在這裡找到我</h2>
						<ul className="flex flex-col justify-center items-center">
							{/* <li className="">
								<a
									className="block size-9.5 md:hover:scale-110 md:hover:duration-300 duration-300"
									href="https://drive.google.com/file/d/13TBDCyRM_vy8e0wKuRwXF1Vt5mCaFEgQ/view?usp=drive_link"
									target="_blank"
									rel="noopener noreferrer"
								>
									<div className="img">
										<img src={ic_cv} alt="cv" />
									</div>
									<span className="text-[0em] none">cv</span>
								</a>
							</li> */}
							<li className="my-3">
								<a
									className="block size-7 md:hover:scale-110 md:hover:duration-300 duration-300"
									href="https://www.linkedin.com/in/jopei-front-end-engineer/"
									target="_blank"
									rel="noopener noreferrer"
								>
									<div className="img">
										<img src={ic_linkedin} alt="LinkedIn" />
									</div>
									<span className="text-[0em] none">LinkedIn</span>
								</a>
							</li>
							<li className="my-1">
								<a className="block size-7 md:hover:scale-110 md:hover:duration-300 duration-300" href="https://github.com/jopei-liao" target="_blank" rel="noopener noreferrer">
									<div className="img">
										<img src={ic_github} alt="GitHub" />
									</div>
									<span className="text-[0em] none">GitHub</span>
								</a>
							</li>
							<li className="my-3">
								<a className="block size-7 md:hover:scale-110 md:hover:duration-300 duration-300" href="https://www.behance.net/jopei-liao" target="_blank" rel="noopener noreferrer">
									<div className="img">
										<img src={ic_behance} alt="GitHub" />
									</div>
									<span className="text-[0em] none">GitHub</span>
								</a>
							</li>
							<li>
								<a className="block size-8.5 md:hover:scale-110 md:hover:duration-300 duration-300" href="mailto:jopei.liao@gmail.com" target="_blank" rel="noopener noreferrer">
									<div className="img">
										<img src={ic_email} alt="Email" />
									</div>
									<span className="text-[0em] none">Email</span>
								</a>
							</li>
						</ul>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Home;
