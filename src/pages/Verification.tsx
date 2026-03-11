import { useParams } from 'react-router-dom';
import { stampedDocuments, getDocumentById } from '@/data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, CheckCircle, QrCode, FileText, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';

export default function Verification() {
  const { code } = useParams();
  const [searchCode, setSearchCode] = useState(code || '');
  const [result, setResult] = useState(() => code ? stampedDocuments.find(s => s.verificationCode === code) : null);

  const handleSearch = () => {
    setResult(stampedDocuments.find(s => s.verificationCode === searchCode) || null);
  };

  const doc = result ? getDocumentById(result.documentId) : null;

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-lg space-y-6 animate-fade-in">
        <div className="text-center space-y-2">
          <Shield className="h-12 w-12 mx-auto text-primary" />
          <h1 className="text-2xl font-heading font-bold">Document Verification</h1>
          <p className="text-sm text-muted-foreground">Federal TVET Institute — Verify document authenticity</p>
        </div>

        <Card>
          <CardContent className="pt-6">
            <div className="flex gap-2">
              <Input
                placeholder="Enter verification code (e.g. FTVET-2025-IT4039-A7B3)"
                value={searchCode}
                onChange={e => setSearchCode(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSearch()}
              />
              <Button onClick={handleSearch}>Verify</Button>
            </div>
          </CardContent>
        </Card>

        {result && doc ? (
          <Card className="border-success/30">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2 text-success">
                <CheckCircle className="h-5 w-5" /> Document Verified
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center p-6 border rounded-lg bg-success/5">
                <div className="border-4 border-success/30 rounded-xl inline-block px-6 py-4">
                  <p className="font-heading font-bold text-lg text-success">OFFICIALLY APPROVED</p>
                  <p className="font-bold mt-1">{result.institutionName}</p>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Document:</span><span className="font-medium">{doc.title}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Document ID:</span><span className="font-mono">{doc.documentId}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Authority:</span><span>{result.authority}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Approval Date:</span><span>{new Date(result.approvalDate).toLocaleDateString()}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Verification Code:</span><span className="font-mono text-primary">{result.verificationCode}</span></div>
              </div>

              <Button variant="outline" className="w-full" size="sm">
                <Download className="mr-2 h-4 w-4" /> Download Stamped Document
              </Button>
            </CardContent>
          </Card>
        ) : code && !result ? (
          <Card className="border-destructive/30">
            <CardContent className="p-6 text-center">
              <p className="text-destructive font-medium">Document not found</p>
              <p className="text-sm text-muted-foreground mt-1">The verification code does not match any approved document.</p>
            </CardContent>
          </Card>
        ) : null}

        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            Sample codes: <button onClick={() => { setSearchCode('FTVET-2025-IT4039-A7B3'); }} className="text-primary hover:underline font-mono">FTVET-2025-IT4039-A7B3</button>
            {' • '}
            <button onClick={() => { setSearchCode('FTVET-2025-IT4040-C9D1'); }} className="text-primary hover:underline font-mono">FTVET-2025-IT4040-C9D1</button>
          </p>
        </div>
      </div>
    </div>
  );
}
