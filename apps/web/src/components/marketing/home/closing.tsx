import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { ActionLink } from "@/components/marketing/action";
import MarkDrawing from "@/components/marketing/mark-drawing";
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
		<SectionWrapper className="overflow-hidden" id="contact" surface="inverted">
			<StaggerChildren className="grid items-center gap-x-5 gap-y-14 md:grid-cols-12">
				<div className="relative z-10 max-w-[34rem] md:col-span-7 lg:col-span-6">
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
					{withProfile && (
						<Link
							className="mt-9 inline-flex items-center gap-4 rounded-[16px] pr-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-foreground"
							href="/about"
						>
							<Image
								alt=""
								className="size-16 rounded-[14px] object-cover"
								height={64}
								src="/images/founder.jpeg"
								width={64}
							/>
							<span>
								<span className="block font-medium text-base">
									{about("intro.name")}
								</span>
								<span className="text-base text-muted-foreground">
									{about("intro.role")}
								</span>
							</span>
						</Link>
					)}
				</div>
				{/* Behind the text on a phone it would only be noise */}
				<div className="pointer-events-none max-md:hidden md:absolute md:inset-y-0 md:-right-[14%] md:flex md:w-[64%] md:items-center lg:-right-[6%]">
					<MarkDrawing className="h-auto w-full" />
				</div>
			</StaggerChildren>
		</SectionWrapper>
	);
}
