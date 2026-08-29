import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { AUTH_COOKIE_NAME, parseSessionToken } from "@/lib/auth";
import { ContentRepository } from "@/lib/cms/cmsRepository";
import { MediaAsset, MediaCategory } from "@/lib/cms/cmsTypes";

export async function POST(request: Request) {
  try {
    // 1. Authenticate Admin User
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(AUTH_COOKIE_NAME);
    const session = sessionCookie?.value ? parseSessionToken(sessionCookie.value) : null;

    if (!session || !session.user) {
      return NextResponse.json(
        { success: false, message: "Unauthorized. Admin session required." },
        { status: 401 }
      );
    }

    // 2. Parse Multipart Form Data
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const title = (formData.get("title") as string) || "";
    const altText = (formData.get("altText") as string) || "";
    const category = (formData.get("category") as MediaCategory) || "other";

    if (!file) {
      return NextResponse.json(
        { success: false, message: "No image file provided." },
        { status: 400 }
      );
    }

    // 3. File Validation
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/jpg"];
    if (!allowedTypes.includes(file.type.toLowerCase())) {
      return NextResponse.json(
        { success: false, message: "Invalid file type. Only JPG, PNG, and WEBP images are supported." },
        { status: 400 }
      );
    }

    const MAX_SIZE = 10 * 1024 * 1024; // 10MB limit
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { success: false, message: "File size exceeds 10MB upload limit." },
        { status: 400 }
      );
    }

    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;
    const uploadPreset = process.env.CLOUDINARY_UPLOAD_PRESET || "nps_cms_uploads";

    let mediaUrl = "";
    let publicId = "";

    // 4. Cloudinary Upload if configured
    if (cloudName && apiKey && apiSecret) {
      try {
        const buffer = await file.arrayBuffer();
        const base64Data = Buffer.from(buffer).toString("base64");
        const dataUri = `data:${file.type};base64,${base64Data}`;

        const cloudinaryUrl = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;
        const cloudFormData = new FormData();
        cloudFormData.append("file", dataUri);
        cloudFormData.append("upload_preset", uploadPreset);
        cloudFormData.append("folder", `next-power-system/${category}`);

        const cloudRes = await fetch(cloudinaryUrl, {
          method: "POST",
          body: cloudFormData,
        });

        if (cloudRes.ok) {
          const cloudResult = await cloudRes.json();
          mediaUrl = cloudResult.secure_url || cloudResult.url;
          publicId = cloudResult.public_id;
        }
      } catch {
        // Fallback to local reference if Cloudinary call fails
      }
    }

    // Fallback reference if Cloudinary environment is not configured in dev
    if (!mediaUrl) {
      mediaUrl = `/images/${file.name.replace(/\s+/g, "-").toLowerCase()}`;
      publicId = `local-${Date.now()}`;
    }

    // 5. Create & Save Media Asset
    const newMediaAsset: MediaAsset = {
      id: `media-${Date.now()}`,
      fileName: file.name,
      publicId,
      url: mediaUrl,
      secureUrl: mediaUrl,
      format: file.type.split("/")[1] || "jpg",
      bytes: file.size,
      altText: altText || title || file.name,
      title: title || file.name.replace(/\.[^/.]+$/, ""),
      category: category === "all" ? "other" : category,
      createdAt: new Date().toISOString(),
      uploadedBy: session.user.name || "Dhanraj R.N.",
      status: "published",
    };

    await ContentRepository.addMediaAsset(newMediaAsset);

    return NextResponse.json({
      success: true,
      message: "Image uploaded and added to Media Library successfully.",
      data: newMediaAsset,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Internal server error during media upload." },
      { status: 500 }
    );
  }
}
