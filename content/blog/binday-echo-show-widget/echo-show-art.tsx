import { ArtText } from "@/components/blog/art-text";

const WIDTH = 480;
const HEIGHT = 400;
const BODY = { x: 46, y: 62, w: 388, h: 250, r: 24 };
const BEZEL = 14;
const PAD = 24;
const CELL = 5;
const BIN_GAP = 10;

// A wheelie bin on a pixel grid: # lid, b body, r rib, w wheel.
const BIN = [
	"....#######",
	"###########",
	"###########",
	".bbbbbbbbb.",
	".bbbbbbbbb.",
	".bbrbrbrbb.",
	".bbrbrbrbb.",
	".bbrbrbrbb.",
	".bbrbrbrbb.",
	"..brbrbrb..",
	"..brbrbrb..",
	"..bbbbbbb..",
	".ww.....ww.",
];
const BIN_WIDTH = BIN[0].length * CELL;
const BIN_HEIGHT = BIN.length * CELL;
// The middle bin is fainter, as a different bin would be.
const BIN_STRENGTHS = [0.8, 0.45, 0.8];

// Everything on the screen is drawn in a mask: white keeps the screen, black
// cuts through it. So the words and bins show whatever is behind the art, and
// the screen follows the theme without the art knowing the page's background.
const KEEP = "#fff";
const CUT = "#000";

function PixelBin({
	x,
	y,
	strength,
}: {
	x: number;
	y: number;
	strength: number;
}) {
	return (
		<g>
			{BIN.flatMap((row, r) =>
				[...row].map((kind, c) =>
					kind === "." ? null : (
						<rect
							key={`${r}-${c}`}
							x={x + c * CELL}
							y={y + r * CELL}
							width={CELL - 0.7}
							height={CELL - 0.7}
							fill={CUT}
							fillOpacity={
								kind === "#" ? 1 : kind === "r" ? strength / 2 : strength
							}
						/>
					),
				),
			)}
		</g>
	);
}

/**
 * An Echo Show with the widget on its screen, the day before a collection.
 * The words are set in Geist Pixel and the bins are drawn on the same grid.
 */
export function EchoShowArt({
	title = "An Echo Show whose screen reads Tomorrow, Monday 11 January, put out tonight, beside three wheelie bins",
	color,
	id = "echo-show-art",
}: {
	title?: string;
	color?: string;
	id?: string;
}) {
	const { x, y, w, h, r } = BODY;
	const screen = {
		x: x + BEZEL,
		y: y + BEZEL,
		w: w - 2 * BEZEL,
		h: h - 2 * BEZEL,
	};
	const textLeft = screen.x + PAD;
	const bottom = screen.y + screen.h - PAD;
	const binsLeft = screen.x + screen.w - PAD - 3 * BIN_WIDTH - 2 * BIN_GAP;

	return (
		<svg
			viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
			preserveAspectRatio="xMidYMid meet"
			width="100%"
			height="100%"
			color={color}
			role="img"
			aria-label={title}
			style={{ display: "block" }}
		>
			<defs>
				<pattern
					id={`${id}-grid`}
					width="8"
					height="8"
					patternUnits="userSpaceOnUse"
				>
					<rect
						x="3.5"
						y="3.5"
						width="1"
						height="1"
						fill="currentColor"
						opacity="0.12"
					/>
				</pattern>
				<mask
					id={`${id}-screen`}
					maskUnits="userSpaceOnUse"
					x={0}
					y={0}
					width={WIDTH}
					height={HEIGHT}
				>
					<rect
						x={screen.x}
						y={screen.y}
						width={screen.w}
						height={screen.h}
						rx={r - 10}
						fill={KEEP}
					/>
					<ArtText
						font="pixel"
						size={54}
						x={textLeft}
						y={screen.y + PAD + 42}
						fill={CUT}
					>
						Tomorrow
					</ArtText>
					<ArtText
						font="mono"
						size={11.5}
						x={textLeft + 2}
						y={screen.y + PAD + 68}
						fill={CUT}
						fillOpacity={0.75}
					>
						Monday 11 January
					</ArtText>
					<ArtText
						font="mono"
						size={11.5}
						x={textLeft + 2}
						y={bottom - 1}
						fill={CUT}
					>
						Put out tonight
					</ArtText>
					{BIN_STRENGTHS.map((strength, k) => (
						<PixelBin
							key={k}
							x={binsLeft + k * (BIN_WIDTH + BIN_GAP)}
							y={bottom - BIN_HEIGHT}
							strength={strength}
						/>
					))}
				</mask>
			</defs>
			<rect
				x={-2000}
				y={-2000}
				width={WIDTH + 4000}
				height={HEIGHT + 4000}
				fill={`url(#${id}-grid)`}
			/>
			{/* Foot */}
			<rect
				x={x + 96}
				y={y + h - 6}
				width={w - 192}
				height={24}
				rx={8}
				fill="currentColor"
				fillOpacity={0.22}
			/>
			{/* Body and camera */}
			<rect
				x={x}
				y={y}
				width={w}
				height={h}
				rx={r}
				fill="currentColor"
				fillOpacity={0.1}
				stroke="currentColor"
				strokeWidth={2}
			/>
			<circle
				cx={x + w / 2}
				cy={y + BEZEL / 2 + 0.5}
				r={2}
				fill="currentColor"
				fillOpacity={0.6}
			/>
			<rect
				x={screen.x}
				y={screen.y}
				width={screen.w}
				height={screen.h}
				fill="currentColor"
				mask={`url(#${id}-screen)`}
			/>
		</svg>
	);
}
