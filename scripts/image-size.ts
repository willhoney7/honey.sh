/** Reads the pixel size of a PNG or JPEG from its header, so link previews can declare it. */
export function readImageSize(
	bytes: Uint8Array,
	filePath: string
): { height: number; width: number } {
	let view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);

	// PNG: fixed signature, then the IHDR chunk holds width and height.
	if (view.getUint32(0) === 0x89504e47) {
		return { width: view.getUint32(16), height: view.getUint32(20) };
	}

	// JPEG: walk the segments until a start-of-frame marker.
	if (view.getUint16(0) === 0xffd8) {
		let offset = 2;
		while (offset + 9 < bytes.length) {
			if (bytes[offset] !== 0xff) break;
			let marker = bytes[offset + 1];
			let isStartOfFrame =
				marker >= 0xc0 &&
				marker <= 0xcf &&
				marker !== 0xc4 &&
				marker !== 0xc8 &&
				marker !== 0xcc;
			if (isStartOfFrame) {
				return { height: view.getUint16(offset + 5), width: view.getUint16(offset + 7) };
			}
			offset += 2 + view.getUint16(offset + 2);
		}
	}

	throw new Error(`Couldn't read the size of ${filePath} (expected a PNG or JPEG)`);
}
