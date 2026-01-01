import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { SearchX } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container flex min-h-[calc(100vh-10rem)] items-center justify-center py-12">
      <Card className="w-full max-w-lg text-center shadow-xl">
        <CardHeader>
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <SearchX className="h-6 w-6 text-primary" />
          </div>
          <CardTitle className="mt-4 text-2xl font-headline">404 - Page Not Found</CardTitle>
          <CardDescription>
            Looks like you've ventured into uncharted territory. The page you're looking for isn't here. Please don't try this stunt again!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/">Return to Home Base</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
