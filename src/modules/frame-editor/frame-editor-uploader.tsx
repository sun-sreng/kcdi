import { Button } from "@gmana/ui/components/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@gmana/ui/components/card"
import { InlineAlert } from "@gmana/ui/components/inline-alert"
import { cn } from "cn"
import { ImagePlus, RefreshCw, Trash2 } from "lucide-react"

import { useFileDrop } from "./frame-editor-hooks"

export const ImageUploader = ({
  userImage,
  error,
  onImageUpload,
  onBrowse,
  onRemove,
}: {
  userImage: HTMLImageElement | null
  error: string | null
  onImageUpload: (file: File) => void
  onBrowse: () => void
  onRemove: () => void
}) => {
  const { isDragging, dropProps } = useFileDrop(onImageUpload)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">1. Upload your photo</CardTitle>
        <CardDescription>A clear, front-facing photo works best. JPG, PNG or WebP.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {userImage ? (
          <div {...dropProps} className={cn("flex items-center gap-4 rounded-lg border p-3 transition-colors", isDragging ? "border-primary bg-accent" : "border-border")}>
            <img src={userImage.src} alt="Your uploaded photo" className="size-14 shrink-0 rounded-full object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">Photo added</p>
              <p className="truncate text-xs text-muted-foreground">
                {userImage.naturalWidth} × {userImage.naturalHeight}px
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={onBrowse} icon={<RefreshCw />} aria-label="Change photo">
                <span className="hidden sm:inline">Change</span>
              </Button>
              <Button variant="ghost" size="icon-sm" onClick={onRemove} aria-label="Remove photo">
                <Trash2 />
              </Button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            {...dropProps}
            onClick={onBrowse}
            className={cn(
              "flex w-full cursor-pointer touch-manipulation flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed p-8 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none sm:p-10",
              isDragging ? "border-primary bg-accent" : "border-border hover:border-primary/50 hover:bg-accent/50"
            )}
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <ImagePlus className="size-6" />
            </span>
            <span className="text-sm font-medium">{isDragging ? "Drop your photo here" : "Choose a photo"}</span>
            <span className="text-xs text-muted-foreground sm:hidden">Tap to pick from your photos</span>
            <span className="hidden text-xs text-muted-foreground sm:inline">
              Drag it here, click to browse, or paste with <kbd className="rounded border px-1 font-mono text-[0.7rem]">Ctrl</kbd>+
              <kbd className="rounded border px-1 font-mono text-[0.7rem]">V</kbd>
            </span>
          </button>
        )}
        {error && (
          <InlineAlert tone="destructive" title="Couldn't use that file">
            {error}
          </InlineAlert>
        )}
      </CardContent>
    </Card>
  )
}
