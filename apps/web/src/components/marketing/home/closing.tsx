import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { ActionLink } from "@/components/marketing/action";
import SectionWrapper from "@/components/marketing/section-wrapper";
import StaggerChildren from "@/components/marketing/stagger-children";
import { H2 } from "@/components/ui/typography";
import { Link } from "@/i18n/navigation";

export default async function Closing({
	title,
	description,
	withProfile = false,
}: {
	title?: string;
	description?: string;
	withProfile?: boolean;
}) {
	const [t, tc, about, tf] = await Promise.all([
		getTranslations("home"),
		getTranslations("contact"),
		getTranslations("about"),
		getTranslations("footer"),
	]);
	const email = tf("address.email");

	return (
		<SectionWrapper id="contact" surface="inverted">
			<StaggerChildren
				className={
					withProfile
						? "grid gap-x-6 gap-y-10 md:grid-cols-12"
						: "flex justify-center text-center"
				}
			>
				<div className="max-w-[34rem] md:col-span-6">
					<H2>{title ?? tc("title")}</H2>
					<p className="mt-5 max-w-[48ch] text-foreground/80 text-lg leading-[1.6]">
						{description ?? tc("subtitle")}
					</p>

					<ActionLink
						arrow
						className="mt-10"
						href="/book"
						location="home_closing"
					>
						{tc("booking.cta")}
					</ActionLink>
					<p className="mt-8 text-base text-muted-foreground">
						{t("closing.mail")}{" "}
						<a
							className="text-foreground underline decoration-foreground/30 underline-offset-4 outline-none transition-colors duration-150 hover:decoration-foreground focus-visible:decoration-foreground"
							href={`mailto:${email}`}
						>
							{email}
						</a>
					</p>
				</div>
				{withProfile && (
					<Link
						className="flex items-center gap-5 rounded-[16px] outline-none hover:underline focus-visible:ring-2 focus-visible:ring-foreground md:col-span-5 md:col-start-8 md:self-center"
						href="/about"
					>
						<Image
							alt=""
							className="size-20 rounded-[16px] object-cover lg:size-24"
							height={96}
							src="/images/founder.jpeg"
							width={96}
						/>
						<span>
							<span className="block font-display text-xl">
								{about("intro.name")}
							</span>
							<span className="text-base text-muted-foreground">
								{about("intro.role")}
							</span>
						</span>
					</Link>
				)}
			</StaggerChildren>
		</SectionWrapper>
	);
}
