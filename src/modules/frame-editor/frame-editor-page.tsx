import { useEffect, useRef, useState } from "react"
import { Container } from "@gmana/ui/components/container"

import { CanvasEditor } from "./frame-editor-canvas"
import { frames } from "./frame-editor-constants"
import { downloadCanvasImage, drawFrameComposite, readImageFile } from "./frame-editor-functions"
import { useCanvasPanZoom, useFrameImage, usePasteImage } from "./frame-editor-hooks"
import { FrameSelector } from "./frame-editor-selector"
import type { Frame } from "./frame-editor-type"
import { ImageUploader } from "./frame-editor-uploader"
import { isImageFile } from "./frame-editor-utils"

export function ProfileFrameEditor() {
  const [userImage, setUserImage] = useState<HTMLImageElement | null>(null)
  const [uploadError, setUploadError] = useState<string | null>(null)
  const [selectedFrame, setSelectedFrame] = useState<Frame>(frames[0])
  const frameImage = useFrameImage(selectedFrame)

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { offset, scale, isPanning, setScale, zoomBy, reset: resetPanZoom, getCanvasProps } = useCanvasPanZoom(canvasRef)

  const handleImageUpload = (file: File) => {
    if (!isImageFile(file)) {
      setUploadError(`"${file.name}" isn't an image. Choose a JPG, PNG or WebP photo.`)
      return
    }
    readImageFile(file)
      .then((img) => {
        setUserImage(img)
        setUploadError(null)
        resetPanZoom()
      })
      .catch(() => setUploadError("We couldn't read that image. It may be damaged or in an unsupported format; try another photo."))
  }

  usePasteImage(handleImageUpload)

  const openFilePicker = () => fileInputRef.current?.click()

  const removeImage = () => {
    setUserImage(null)
    setUploadError(null)
    resetPanZoom()
  }

  useEffect(() => {
    if (canvasRef.current) {
      drawFrameComposite(canvasRef.current, { userImage, frameImage, frame: selectedFrame, offset, scale })
    }
  }, [userImage, frameImage, selectedFrame, offset, scale])

  const downloadImage = () => {
    if (canvasRef.current) downloadCanvasImage(canvasRef.current, selectedFrame.id)
  }

  return (
    <section>
      <Container className="max-w-(--breakpoint-2xl) space-y-6">
        <header className="space-y-2 text-center lg:text-left">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Frame your profile picture</h1>
          <p className="mx-auto max-w-2xl text-sm text-muted-foreground sm:text-base lg:mx-0">
            Upload a photo, pick a frame, then download a picture ready to share. Your photo stays on your device; nothing is uploaded.
          </p>
        </header>

        {/* Mobile: upload, preview, frames, so the preview sits right below the photo.
            Desktop: upload and frames on the left, a sticky preview on the right. */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
          <div className="lg:col-start-1">
            <ImageUploader userImage={userImage} error={uploadError} onImageUpload={handleImageUpload} onBrowse={openFilePicker} onRemove={removeImage} />
          </div>
          <div className="lg:sticky lg:top-20 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
            <CanvasEditor
              userImage={userImage}
              scale={scale}
              isPanning={isPanning}
              setScale={setScale}
              zoomBy={zoomBy}
              onReset={resetPanZoom}
              canvasProps={{
                ...getCanvasProps(),
                ref: canvasRef as React.RefObject<HTMLCanvasElement>,
              }}
              onDownload={downloadImage}
              onBrowse={openFilePicker}
              onImageUpload={handleImageUpload}
            />
          </div>
          <div className="lg:col-start-1 lg:self-start">
            <FrameSelector selectedFrameId={selectedFrame.id} onSelectFrame={setSelectedFrame} />
          </div>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) handleImageUpload(file)
            // Clear it so choosing the same file again still fires onChange.
            e.target.value = ""
          }}
        />
      </Container>
    </section>
  )
}
