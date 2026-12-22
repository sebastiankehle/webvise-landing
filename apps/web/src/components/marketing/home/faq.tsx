import { getTranslations } from "next-intl/server";

import { ArrowLink } from "@/components/marketing/action";
import { FaqList } from "@/components/marketing/faq-list";
import { SectionHeading } from "@/components/marketing/section-heading";
import SectionWrapper from "@/components/marketing/section-wrapper";
import StaggerChildren from "@/components/marketing/stagger-children";

const questionKeys = ["2", "0", "6", "9", "3", "7"] as const;

export default async function Faq() {
	const tf = await getTranslations("faq");

	return (
		<SectionWrapper id="faq" surface="alternate">
			<SectionHeading
				action={<ArrowLink href="/faq">{tf("hub.linkAll")}</ArrowLink>}
				title={tf("title")}
			/>
			<StaggerChildren className="mt-10 md:mt-14">
				<FaqList
					className="gap-x-10 gap-y-9 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-14 lg:gap-y-11"
					items={questionKeys.map((key) => ({
						question: tf(`items.${key}.question`),
						answer: tf(`items.${key}.answer`),
					}))}
				/>
			</StaggerChildren>
		</SectionWrapper>
	);
}
