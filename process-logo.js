const sharp = require('sharp');
const path = require('path');
const fs = require('fs');
const Jimp = require('jimp');

async function processLogo() {
    const imgPath = path.join(__dirname, 'assets', 'CHAPAORIGENCOMBI.png');
    console.log("Reading image with Jimp to remove background...");

    // Read the image
    const image = await Jimp.read(imgPath);

    // Crop 130 pixels from left and right to remove the fake gray sidebar artifacts from the screenshot
    const cropX = 130;
    const cropW = image.bitmap.width - 260;
    image.crop(cropX, 0, cropW, image.bitmap.height);

    const width = image.bitmap.width;
    const height = image.bitmap.height;

    // Get the color of the top-left pixel (assumed to be background, EAEAEA)
    const bgColor = image.getPixelColor(0, 0);
    const rgba = Jimp.intToRGBA(bgColor);

    const tolerance = 50; // Increased tolerance for background color variation

    image.scan(0, 0, width, height, function (x, y, idx) {
        const red = this.bitmap.data[idx + 0];
        const green = this.bitmap.data[idx + 1];
        const blue = this.bitmap.data[idx + 2];

        if (
            Math.abs(red - rgba.r) <= tolerance &&
            Math.abs(green - rgba.g) <= tolerance &&
            Math.abs(blue - rgba.b) <= tolerance
        ) {
            // Set alpha to 0 (transparent)
            this.bitmap.data[idx + 3] = 0;
        }
    });

    const transparentBuffer = await image.getBufferAsync(Jimp.MIME_PNG);

    console.log("Creating transparent logo for app...");
    await sharp(transparentBuffer)
        .resize({ width: 1000 })
        .png()
        .toFile(path.join(__dirname, 'assets', 'logo-transparent.png'));

    console.log("Creating chapa-icon.png...");
    await sharp(transparentBuffer)
        .resize({ width: 900, height: 900, fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
        .extend({ top: 62, bottom: 62, left: 62, right: 62, background: { r: 255, g: 255, b: 255, alpha: 1 } })
        .png()
        .toFile(path.join(__dirname, 'assets', 'chapa-icon.png'));

    console.log("Creating chapa-adaptive.png...");
    await sharp(transparentBuffer)
        .resize({ width: 600, height: 600, fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
        .extend({ top: 240, bottom: 240, left: 240, right: 240, background: { r: 255, g: 255, b: 255, alpha: 0 } })
        .png()
        .toFile(path.join(__dirname, 'assets', 'chapa-adaptive.png'));

    console.log("Creating chapa-splash.png...");
    await sharp(transparentBuffer)
        .resize({ width: 900, height: 2000, fit: 'contain', background: { r: 254, g: 254, b: 254, alpha: 1 } })
        .extend({ top: 218, bottom: 218, left: 171, right: 171, background: { r: 254, g: 254, b: 254, alpha: 1 } })
        .png()
        .toFile(path.join(__dirname, 'assets', 'chapa-splash.png'));

    console.log("Images processed successfully! You can verify them.");
}

processLogo().catch(console.error);
