import Image from "next/image";
import "./hero-wall.css";

/** Artwork shared with the reels and the website, order software and
 * automation campaigns. On arrival the cards fan out once from behind the
 * middle one, then the picture holds still. `width` is the drawn width at
 * the full 1232px. */
export default function HeroWall({
	label,
	locale,
}: {
	label: string;
	locale: string;
}) {
	const lang = locale === "de" ? "de" : "en";
	const pictures = [
		{ name: "booking", src: "/images/campaign/booking.webp", width: 270 },
		{ name: "route", src: "/images/campaign/route.webp", width: 270 },
		{
			name: "site",
			src:
				lang === "de"
					? "/images/case-studies/mp-bau-construction/site-hero.webp"
					: "/images/campaign/site-hero-en.webp",
			width: 420,
		},
		{ name: "orders", src: `/images/campaign/orders-${lang}.webp`, width: 345 },
		{ name: "memory", src: "/images/campaign/memory.webp", width: 395 },
		{ name: "plan", src: "/images/home/wall/floor-plan.webp", width: 210 },
		{ name: "portal", src: "/images/home/wall/portal-pdf.webp", width: 210 },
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
							sizes={`(min-width:1280px) ${width}px, (min-width:640px) ${Math.round(width / 12)}vw, ${Math.round(width / 7)}vw`}
							src={src}
						/>
					</div>
				))}
			</div>
		</div>
	);
}
