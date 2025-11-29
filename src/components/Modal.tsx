import type { Pin } from "@/types";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { usePins } from "@/store/usePinStore";


export const Modal: React.FC = () => {
    const { selectedPin, setSelectedPin } = usePins();
    return (
        <Dialog open={!!selectedPin} onOpenChange={() => setSelectedPin(null as unknown as Pin)}>
            <DialogContent className="max-w-lg">
                <DialogHeader>
                    <DialogTitle className="text-2xl text-center">{selectedPin?.name}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 mt-4">

                    <div className="flex gap-2">
                        <p className="text-sm text-muted-foreground">{selectedPin?.shortDescription || ""}</p>
                    </div>
                    <p className="leading-relaxed text-justify">{selectedPin?.longDescription || ""}</p>
                </div>
            </DialogContent>
        </Dialog>
    );
};
