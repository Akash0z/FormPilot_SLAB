import React, { useState } from 'react';
import { 
  FolderLock, 
  Upload, 
  CheckCircle2, 
  AlertTriangle, 
  FileText, 
  Trash2, 
  ShieldCheck, 
  Sparkles, 
  Plus, 
  X, 
  Lock,
  Eye
} from 'lucide-react';
import { VaultDocument, DocumentType } from '../types';

interface DocumentVaultModalProps {
  isOpen: boolean;
  onClose: () => void;
  documents: VaultDocument[];
  onAddDocument: (doc: VaultDocument) => void;
  onRemoveDocument: (id: string) => void;
}

export const DocumentVaultModal: React.FC<DocumentVaultModalProps> = ({
  isOpen,
  onClose,
  documents,
  onAddDocument,
  onRemoveDocument,
}) => {
  const [selectedDoc, setSelectedDoc] = useState<VaultDocument | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [newDocType, setNewDocType] = useState<DocumentType>('income_cert');
  const [newDocName, setNewDocName] = useState('Tahsil Office Annual Income Certificate 2026');
  const [issuer, setIssuer] = useState('Revenue Department, Government of Maharashtra');

  if (!isOpen) return null;

  const handleSimulateUpload = (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);

    setTimeout(() => {
      const created: VaultDocument = {
        id: `doc-${Date.now()}`,
        name: newDocName,
        type: newDocType,
        fileName: `${newDocType}_verified_signed.pdf`,
        fileSize: '1.4 MB',
        uploadedAt: new Date().toISOString().split('T')[0],
        status: 'verified',
        issuer: issuer || 'Competent Authority',
        tags: ['Verified Metadata', 'Certificate Authenticated'],
        metadata: {
          pages: 1,
          extractedIncome: 350000,
          identifierNumber: `REV-${Math.floor(100000 + Math.random() * 900000)}`,
          validUntilYear: 2027,
        },
      };

      onAddDocument(created);
      setIsUploading(false);
      setSelectedDoc(created);
    }, 600);
  };

  const hasIncomeCert = documents.some((d) => d.type === 'income_cert');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <FolderLock className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white">Student Document Vault</h2>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20">
                  Zero Raw Data Exposure
                </span>
              </div>
              <p className="text-xs text-slate-400">
                FormPilot inspects encrypted metadata only for instant eligibility verification.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Layout */}
        <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 overflow-y-auto flex-1">
          {/* Left 2 Cols: Document List */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Uploaded Certificates & IDs ({documents.length})
              </span>

              {!hasIncomeCert && (
                <span className="text-xs text-rose-400 flex items-center gap-1 font-semibold">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Income Certificate missing
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {documents.map((doc) => {
                const isSelected = selectedDoc?.id === doc.id;
                return (
                  <div
                    key={doc.id}
                    onClick={() => setSelectedDoc(doc)}
                    className={`p-3.5 rounded-xl border transition-all cursor-pointer relative ${
                      isSelected
                        ? 'bg-blue-950/40 border-blue-500 ring-2 ring-blue-500/20'
                        : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-blue-400" />
                        <span className="text-xs font-semibold text-white truncate max-w-[140px]">
                          {doc.name}
                        </span>
                      </div>
                      <span className="px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-bold border border-emerald-500/20">
                        {doc.status}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-400 truncate mb-2">Issuer: {doc.issuer}</p>

                    <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono pt-2 border-t border-slate-900">
                      <span>{doc.fileSize}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemoveDocument(doc.id);
                          if (selectedDoc?.id === doc.id) setSelectedDoc(null);
                        }}
                        className="text-slate-500 hover:text-rose-400 transition-colors p-1"
                        title="Remove Document"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick Upload Action Form */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80 space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Plus className="w-3.5 h-3.5 text-emerald-400" />
                Upload New Certificate to Vault
              </h4>

              <form onSubmit={handleSimulateUpload} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block text-slate-400 mb-1">Document Category</label>
                    <select
                      value={newDocType}
                      onChange={(e) => setNewDocType(e.target.value as DocumentType)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-blue-500"
                    >
                      <option value="income_cert">Annual Income Certificate</option>
                      <option value="college_id">College Identity Card</option>
                      <option value="marksheet">Marksheet / Official Transcript</option>
                      <option value="aadhaar">Aadhaar / National ID</option>
                      <option value="resume">Updated Technical Resume</option>
                      <option value="statement_of_purpose">Statement of Purpose Draft</option>
                      <option value="recommendation_letter">Faculty Recommendation Letter</option>
                      <option value="domicile_cert">State Domicile Certificate</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">Document Name / Title</label>
                    <input
                      type="text"
                      value={newDocName}
                      onChange={(e) => setNewDocName(e.target.value)}
                      placeholder="e.g. Income Certificate 2026"
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isUploading}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md transition-colors cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>{isUploading ? 'Extracting Metadata...' : 'Upload & Verify to Vault'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Right Col: Document Metadata Inspector */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-amber-400" />
                Metadata Inspector
              </span>
              <span className="text-[10px] text-slate-500 font-mono">Encrypted Hash</span>
            </div>

            {selectedDoc ? (
              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-semibold">Document Title</span>
                  <span className="font-semibold text-white">{selectedDoc.name}</span>
                </div>

                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-semibold">Issuer Authority</span>
                  <span className="text-slate-300">{selectedDoc.issuer}</span>
                </div>

                <div>
                  <span className="text-slate-500 block text-[10px] uppercase font-semibold">Type & Format</span>
                  <span className="font-mono text-slate-300">{selectedDoc.type} • {selectedDoc.fileSize}</span>
                </div>

                {selectedDoc.metadata.identifierNumber && (
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-semibold">Masked Identifier</span>
                    <span className="font-mono text-blue-400 font-bold">{selectedDoc.metadata.identifierNumber}</span>
                  </div>
                )}

                {selectedDoc.metadata.extractedGpa && (
                  <div>
                    <span className="text-slate-500 block text-[10px] uppercase font-semibold">Verified GPA</span>
                    <span className="font-mono text-emerald-400 font-bold">{selectedDoc.metadata.extractedGpa} / 10.0</span>
                  </div>
                )}

                <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 text-[11px] text-slate-400 space-y-1">
                  <div className="flex items-center gap-1 text-emerald-400 font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Agent Privacy Protected</span>
                  </div>
                  <p>
                    Only cryptographic hashes and validated attributes are passed to FormPilot agents during form autofilling.
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-slate-500 text-xs">
                Select any document to inspect its verified metadata.
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
