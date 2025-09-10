
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Wrench, LifeBuoy, Book, Ticket, History, Search } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

const faqs = [
  {
    question: "How do I set up an assignment?",
    answer: "To set up an assignment, go to the 'Assessments' page, select the 'New Assignment' tab, fill in the title, instructions, due date, and point value. You can also configure file upload requirements before saving."
  },
  {
    question: "What are the best practices for creating an engaging quiz?",
    answer: "To create an engaging quiz, use clear and concise questions, provide immediate feedback if possible, and vary the question types. Also, ensure the quiz aligns with the learning objectives of your lesson."
  },
  {
    question: "How do I manage live class recordings?",
    answer: "After a live class, go to the 'Live Classes' page and find the session in the 'Past Sessions' list. From there, you can manage the recording, such as uploading it for students to view or downloading it for your records."
  }
];

const ticketHistory = [
    { id: 'TKT-101', subject: 'Video upload failing', status: 'Resolved', updated: '2 days ago' },
    { id: 'TKT-102', subject: 'Student cannot see quiz', status: 'In Progress', updated: '3 hours ago' },
    { id: 'TKT-103', subject: 'Question about payout', status: 'Open', updated: '15 minutes ago' },
]

export default function SupportPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Support Center</h2>
        <p className="mt-2 text-muted-foreground">
          Find answers, submit tickets, and manage your support requests.
        </p>
      </div>

      <Tabs defaultValue="knowledge-base" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="knowledge-base">
            <Book className="mr-2 h-4 w-4" />
            Knowledge Base
          </TabsTrigger>
          <TabsTrigger value="submit-ticket">
            <Ticket className="mr-2 h-4 w-4" />
            Submit a Ticket
          </TabsTrigger>
          <TabsTrigger value="ticket-history">
            <History className="mr-2 h-4 w-4" />
            My Ticket History
          </TabsTrigger>
        </TabsList>
        <TabsContent value="knowledge-base" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
              <CardDescription>Find quick answers to common problems.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative mb-6">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Search the knowledge base..." className="pl-10" />
              </div>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, i) => (
                    <AccordionItem value={`item-${i}`} key={i}>
                        <AccordionTrigger>{faq.question}</AccordionTrigger>
                        <AccordionContent>
                           {faq.answer}
                        </AccordionContent>
                    </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="submit-ticket" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Submit a Support Ticket</CardTitle>
              <CardDescription>Report a technical issue you are facing.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="e.g., 'Unable to upload video'" />
              </div>
               <div>
                  <Label htmlFor="urgency">Urgency</Label>
                  <Select>
                      <SelectTrigger id="urgency">
                          <SelectValue placeholder="Select urgency level..." />
                      </SelectTrigger>
                      <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                  </Select>
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Please provide a detailed explanation of the problem..." className="min-h-[150px]" />
              </div>
              <Button size="lg">Submit Ticket</Button>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="ticket-history" className="mt-6">
           <Card>
            <CardHeader>
              <CardTitle>My Ticket History</CardTitle>
              <CardDescription>Check the status of your previously submitted tickets.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Ticket ID</TableHead>
                            <TableHead>Subject</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Last Updated</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {ticketHistory.map(ticket => (
                            <TableRow key={ticket.id}>
                                <TableCell className="font-mono">{ticket.id}</TableCell>
                                <TableCell className="font-medium">{ticket.subject}</TableCell>
                                <TableCell>
                                    <Badge variant={ticket.status === 'Resolved' ? 'secondary' : ticket.status === 'Open' ? 'default' : 'outline'}>
                                        {ticket.status}
                                    </Badge>
                                </TableCell>
                                <TableCell>{ticket.updated}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
