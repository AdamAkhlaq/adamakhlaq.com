import { ArrowDown, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE_GRADIENT } from "@/lib/gradients";

const FUNCTION = "Lambda function";

const lanes = [
	{
		label: "Every day",
		steps: [
			{ title: "EventBridge Scheduler", note: "00:10, London time" },
			{ title: FUNCTION, note: "asks the council, saves the dates" },
			{ title: "Alexa Data Store", note: "passes them to the Echo" },
			{ title: "Echo Show widget", note: "counts the days itself" },
		],
	},
	{
		label: "When I ask",
		steps: [
			{ title: "Echo Show", note: "“Alexa, open bin day”" },
			{ title: "Alexa", note: "my private skill" },
			{ title: FUNCTION, note: "the same one" },
			{ title: "Echo Show", note: "speech and a full-screen view" },
		],
	},
];

/** In-body diagram: the two ways the one function gets started. */
export function FlowFigure({ caption }: { caption: string }) {
	return (
		<figure className="flex flex-col gap-3">
			<div
				className="flex flex-col gap-6 overflow-hidden rounded-2xl border p-4 sm:p-6"
				style={{ backgroundImage: SITE_GRADIENT }}
			>
				{lanes.map((lane) => (
					<div key={lane.label} className="flex flex-col gap-2.5">
						<p className="font-mono text-[11.5px] text-muted-foreground">
							{lane.label}
						</p>
						<ol className="flex flex-col items-stretch gap-1.5 sm:flex-row sm:gap-1">
							{lane.steps.map((step, i) => (
								<li
									key={i}
									className="flex flex-col items-stretch gap-1.5 sm:flex-1 sm:flex-row sm:items-center sm:gap-1"
								>
									{i > 0 && (
										<>
											<ArrowDown
												className="size-3.5 shrink-0 self-center text-muted-foreground sm:hidden"
												aria-hidden
											/>
											<ArrowRight
												className="hidden size-3.5 shrink-0 text-muted-foreground sm:block"
												aria-hidden
											/>
										</>
									)}
									<div
										className={cn(
											"flex flex-1 flex-col gap-1 rounded-xl border bg-background p-3 shadow-[0_10px_30px_-18px_rgb(0_0_0/0.45)] sm:self-stretch",
											step.title === FUNCTION && "ring-1 ring-foreground/80",
										)}
									>
										<span className="text-[13px] font-medium leading-snug text-foreground">
											{step.title}
										</span>
										<span className="text-[12px] leading-snug text-muted-foreground">
											{step.note}
										</span>
									</div>
								</li>
							))}
						</ol>
					</div>
				))}
			</div>
			<figcaption className="text-[13.5px] leading-relaxed text-muted-foreground">
				{caption}
			</figcaption>
		</figure>
	);
}
