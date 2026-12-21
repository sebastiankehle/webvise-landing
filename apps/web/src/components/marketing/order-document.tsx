import { FileText, ScanLine } from "lucide-react";

/** The same document and extracted date appear on the site and in the campaign. */
export function OrderDocument({ de }: { de: boolean }) {
	return (
		<div
			aria-hidden="true"
			className="relative grid size-full place-items-center overflow-hidden bg-[#1a2543] text-[#152039] [container-type:inline-size]"
		>
			<div className="absolute inset-0 opacity-20 [background-image:radial-gradient(#c0d0ff_1px,transparent_1px)] [background-size:4cqw_4cqw]" />
			<div className="relative w-[76%] rounded-[2.4cqw] bg-white p-[4cqw] text-[4.15cqw] leading-tight shadow-xl">
				<div className="flex items-center gap-[2cqw] font-medium">
					<FileText className="size-[5.5cqw] text-[#ce482f]" />
					{de ? "Bestellung 418" : "Order 418"}
					<span className="ml-auto text-[#65718a] text-[3.4cqw]">PDF</span>
				</div>
				<div className="mt-[3.5cqw] flex justify-between border-[#dee4ef] border-t py-[2.6cqw]">
					<span>{de ? "Menge" : "Quantity"}</span>
					<span>{de ? "120 Stück" : "120 units"}</span>
				</div>
				<div className="-mx-[1.6cqw] flex items-center justify-between rounded-[1.4cqw] bg-[#ffeed8] p-[1.6cqw] ring-1 ring-[#ee9b40]">
					<span>{de ? "Liefertermin" : "Delivery date"}</span>
					<span className="flex items-center gap-[1cqw] font-medium">
						<ScanLine className="size-[4.8cqw] text-[#a54e09]" />
						{de ? "21. Mai" : "21 May"}
					</span>
				</div>
			</div>
		</div>
	);
}
