import Image from "next/image";
import { SceneLayer } from "@/components/marketing/scene-player";
import { HeroLoop } from "./hero-loop";
import "./hero-wall.css";

/** Artwork shared with the website, order software and automation campaigns. */
export default function HeroWall({
	label,
	locale,
}: {
	label: string;
	locale: string;
}) {
	const lang = locale === "de" ? "de" : "en";
	const pictures = [
		{
			name: "site",
			src:
				lang === "de"
					? "/images/case-studies/mp-bau-construction/site-hero.webp"
					: "/images/campaign/site-hero-en.webp",
			width: 380,
		},
		{ name: "orders", src: `/images/campaign/orders-${lang}.webp`, width: 310 },
		{ name: "memory", src: "/images/campaign/memory.webp", width: 370 },
		{ name: "plan", src: "/images/home/wall/floor-plan.webp", width: 196 },
		{ name: "portal", src: "/images/home/wall/portal-pdf.webp", width: 185 },
	];
	return (
		<div aria-label={label} className="hw" role="img">
			<div className="hw-plane">
				{pictures.map(({ name, src, width }) => (
					<div className={`hw-tile hw-${name}`} key={name}>
						<Image
							alt=""
							className="object-cover"
							fetchPriority={name === "memory" ? "high" : "auto"}
							fill
							loading="eager"
							quality={90}
							sizes={`(min-width:1080px) ${width}px, (min-width:640px) ${width / 10}vw, ${Math.round(width / 6)}vw`}
							src={src}
						/>
						{name === "memory" && (
							<SceneLayer>
								<HeroLoop />
							</SceneLayer>
						)}
					</div>
				))}
			</div>
		</div>
	);
}
