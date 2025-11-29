import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { pins } from "@/data/Pins";

export const DetailsPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="container mx-auto py-10 px-4 grow">
        <div className="rounded-md border overflow-hidden mt-20">
          <Table>
            <TableHeader>
              <TableRow className="bg-secondary text-secondary-foreground hover:bg-secondary/50 ">
                <TableHead className="text-right">نام</TableHead>
                <TableHead className="text-right">توضیح کوتاه</TableHead>
                <TableHead className="text-right">توضیح کامل</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pins.map((pin) => (
                <TableRow key={pin.id} className="hover:bg-secondary/50">
                  <TableCell className="font-medium">{pin.name}</TableCell>
                  <TableCell>{pin.shortDescription}</TableCell>
                  <TableCell className="max-w-xs ">{pin.longDescription}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
      <Footer />
    </div>
  );
};