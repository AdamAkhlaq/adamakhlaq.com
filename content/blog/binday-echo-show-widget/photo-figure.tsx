import Image, { type StaticImageData } from "next/image";

/** A picture in the post body with a caption. */
export function PhotoFigure({
	image,
	alt,
	caption,
}: {
	image: StaticImageData;
	alt: string;
	caption: string;
}) {
	return (
		<figure className="flex flex-col gap-3">
			<Image
				src={image}
				alt={alt}
				sizes="(min-width: 768px) 680px, 100vw"
				placeholder="blur"
				className="h-auto w-full rounded-2xl"
			/>
			<figcaption className="text-[13.5px] leading-relaxed text-muted-foreground">
				{caption}
			</figcaption>
		</figure>
	);
}
