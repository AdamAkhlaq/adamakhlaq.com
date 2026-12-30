import Image, { type StaticImageData } from "next/image";

/**
 * A picture in the post body with a caption. Until the picture exists, leave
 * `image` out and the figure marks where it will go.
 */
export function PhotoFigure({
	image,
	alt,
	caption,
}: {
	image?: StaticImageData;
	alt: string;
	caption: string;
}) {
	return (
		<figure className="flex flex-col gap-3">
			{image ? (
				<Image
					src={image}
					alt={alt}
					sizes="(min-width: 768px) 680px, 100vw"
					placeholder="blur"
					className="h-auto w-full rounded-2xl border"
				/>
			) : (
				<div className="flex aspect-[3/2] items-center justify-center rounded-2xl border border-dashed p-6 text-center text-sm text-muted-foreground">
					{alt}
				</div>
			)}
			<figcaption className="text-[13.5px] leading-relaxed text-muted-foreground">
				{caption}
			</figcaption>
		</figure>
	);
}
