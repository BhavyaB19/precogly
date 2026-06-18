import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { ShieldCheck } from 'lucide-react'

interface VerifyEvidenceDialogProps {
  open: boolean
  countermeasureName?: string
  onConfirm: (evidence: string) => void
  onCancel: () => void
}

export function VerifyEvidenceDialog({
  open,
  countermeasureName,
  onConfirm,
  onCancel,
}: VerifyEvidenceDialogProps) {
  const [evidence, setEvidence] = useState('')

  const handleConfirm = () => {
    const trimmed = evidence.trim()
    if (!trimmed) return
    onConfirm(trimmed)
    setEvidence('')
  }

  const handleCancel = () => {
    setEvidence('')
    onCancel()
  }

  return (
    <Dialog open={open} onOpenChange={(isOpen) => { if (!isOpen) handleCancel() }}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-green-600" />
            <DialogTitle>Provide verification evidence</DialogTitle>
          </div>
          <DialogDescription>
            {countermeasureName ? (
              <>
                To mark <span className="font-medium text-foreground">{countermeasureName}</span> as
                verified, please document the evidence that confirms it is in place.
              </>
            ) : (
              'To mark this countermeasure as verified, please document the evidence that confirms it is in place.'
            )}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-2 py-2">
          <Label htmlFor="verification-evidence-input">
            Evidence <span className="text-destructive">*</span>
          </Label>
          <Textarea
            id="verification-evidence-input"
            placeholder="e.g. Penetration test report #42 (2026-06-01) — all injection vectors blocked. Code review completed in PR #187."
            value={evidence}
            onChange={(e) => setEvidence(e.target.value)}
            rows={4}
            className="resize-none"
            autoFocus
          />
          {evidence.length > 0 && evidence.trim().length === 0 && (
            <p className="text-xs text-destructive">Evidence cannot be blank or whitespace only.</p>
          )}
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button
            onClick={handleConfirm}
            disabled={!evidence.trim()}
            className="bg-green-600 hover:bg-green-700 text-white"
          >
            <ShieldCheck className="h-4 w-4 mr-1" />
            Mark as Verified
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
