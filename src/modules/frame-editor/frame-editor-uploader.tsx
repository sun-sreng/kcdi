import { useRef, useState } from "react"
import { Upload } from "lucide-react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card"
import { cn } from "@/shared/utils/cn"

export const ImageUploader = ({ onImageUpload }: { onImageUpload: (file: File) => void }) => {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
    if (e.dataTransfer.files?.[0]) onImageUpload(e.dataTransfer.files[0])
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) onImageUpload(e.target.files[0])
  }

  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg">Upload Image</CardTitle>
        <CardDescription>Drag and drop your photo or tap to browse.</CardDescription>
      </CardHeader>
      <CardContent>
        <div
          className={cn(
            "flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 transition-colors sm:p-12",
            isDragging ? "border-primary bg-accent" : "border-border hover:border-primary/50"
          )}
          onDrop={handleDrop}
          onDragOver={(e) => {
            e.preventDefault()
            setIsDragging(true)
          }}
          onDragLeave={() => setIsDragging(false)}
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload className="h-8 w-8 text-muted-foreground sm:h-10 sm:w-10" />
          <p className="mt-2 text-center text-sm text-muted-foreground">Drop file or tap here</p>
        </div>
        <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
      </CardContent>
    </Card>
  )
}
