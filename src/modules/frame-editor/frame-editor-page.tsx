import { useEffect, useRef, useState } from "react"
import { Container } from "@gmana/ui/components/container"

import { CanvasEditor } from "./frame-editor-canvas"
import { frames } from "./frame-editor-constants"
import { downloadCanvasImage, drawFrameComposite, readImageFile } from "./frame-editor-functions"
import { useCanvasPanZoom, useFrameImage } from "./frame-editor-hooks"
import { FrameSelector } from "./frame-editor-selector"
import type { Frame } from "./frame-editor-type"
import { ImageUploader } from "./frame-editor-uploader"
import { isImageFile } from "./frame-editor-utils"

export function ProfileFrameEditor() {
  const [userImage, setUserImage] = useState<HTMLImageElement | null>(null)
  const [selectedFrame, setSelectedFrame] = useState<Frame>(frames[0])
  const frameImage = useFrameImage(selectedFrame)

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { offset, scale, setScale, reset: resetPanZoom, getCanvasProps } = useCanvasPanZoom(canvasRef)

  const handleImageUpload = (file: File) => {
    if (!isImageFile(file)) return
    readImageFile(file)
      .then((img) => {
        setUserImage(img)
        resetPanZoom()
      })
      // An unreadable file leaves the editor unchanged, as before.
      .catch(() => {})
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
      <Container className="grid max-w-(--breakpoint-2xl) grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <ImageUploader onImageUpload={handleImageUpload} />
          <FrameSelector selectedFrameId={selectedFrame.id} onSelectFrame={setSelectedFrame} />
        </div>
        <div className="lg:sticky lg:top-8 lg:h-[calc(100vh-4rem)]">
          <CanvasEditor
            userImage={userImage}
            scale={scale}
            setScale={setScale}
            canvasProps={{
              ...getCanvasProps(),
              ref: canvasRef as React.RefObject<HTMLCanvasElement>,
            }}
            onDownload={downloadImage}
          />
        </div>
      </Container>
    </section>
  )
}
