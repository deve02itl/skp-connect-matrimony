import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Banner } from "@/components/Banner";
import { NewsSection } from "@/components/NewsSection";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface TrusteeData {
  id: number;
  name: string;
  nativePlace: string;
}

const trustees: TrusteeData[] = [
  { id: 1, name: "Shri Rameshbhai Patel", nativePlace: "Ahmedabad" },
  { id: 2, name: "Shri Jitendrabhai Shah", nativePlace: "Surat" },
  { id: 3, name: "Shri Prakashbhai Desai", nativePlace: "Vadodara" },
  { id: 4, name: "Shri Mukeshbhai Modi", nativePlace: "Rajkot" },
  { id: 5, name: "Shri Ashokbhai Trivedi", nativePlace: "Bhavnagar" },
  { id: 6, name: "Shri Hareshbhai Joshi", nativePlace: "Jamnagar" },
  { id: 7, name: "Shri Nileshbhai Mehta", nativePlace: "Gandhinagar" },
  { id: 8, name: "Shri Rajeshbhai Pandya", nativePlace: "Nadiad" },
];

const Trustee = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <Header />
      <main className="flex-1">
        <Banner title="Board of Trustees" subtitle="Meet Our Esteemed Trustees" />
        
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
                  Our Trustees
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  The dedicated individuals who guide and support our community
                </p>
              </div>

              <div className="bg-card rounded-xl shadow-elegant border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead className="w-24 font-heading font-semibold">Sr. No.</TableHead>
                      <TableHead className="font-heading font-semibold">Trustee Name</TableHead>
                      <TableHead className="font-heading font-semibold">Native Place</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {trustees.map((trustee) => (
                      <TableRow key={trustee.id} className="hover:bg-muted/30 transition-colors">
                        <TableCell className="font-medium">{trustee.id}</TableCell>
                        <TableCell className="font-medium text-foreground">{trustee.name}</TableCell>
                        <TableCell className="text-muted-foreground">{trustee.nativePlace}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>
        </section>

        <NewsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Trustee;
