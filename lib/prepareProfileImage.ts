import * as ImageManipulator from "expo-image-manipulator";

/** Keep uploads under server limit (multer 10MB; target ~2MB for mobile). */
const TARGET_MAX_BYTES = 2 * 1024 * 1024;

export type PreparedProfileImage = {
  uri: string;
  name: string;
  type: string;
};

async function fileSize(uri: string): Promise<number | null> {
  try {
    const res = await fetch(uri);
    const blob = await res.blob();
    return blob.size;
  } catch {
    return null;
  }
}

/** Resize and compress a picked photo for profile upload. */
export async function prepareProfileImage(sourceUri: string): Promise<PreparedProfileImage> {
  let width = 1024;
  let compress = 0.72;
  let uri = sourceUri;

  for (let attempt = 0; attempt < 4; attempt++) {
    const result = await ImageManipulator.manipulateAsync(
      uri,
      [{ resize: { width } }],
      { compress, format: ImageManipulator.SaveFormat.JPEG },
    );
    uri = result.uri;
    const size = await fileSize(uri);
    if (size == null || size <= TARGET_MAX_BYTES) {
      return { uri, name: "profile.jpg", type: "image/jpeg" };
    }
    width = Math.round(width * 0.75);
    compress = Math.max(0.35, compress - 0.15);
  }

  return { uri, name: "profile.jpg", type: "image/jpeg" };
}
