import { useState, useRef } from 'react';
import { Download, Edit } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

interface BMCData {
  companyName: string;
  keyPartners: string;
  keyActivities: string;
  keyResources: string;
  valuePropositions: string;
  customerRelationships: string;
  channels: string;
  customerSegments: string;
  costStructure: string;
  revenueStreams: string;
}

export default function BusinessModelCanvas() {
  const [isCanvasView, setIsCanvasView] = useState(false);
  const [data, setData] = useState<BMCData>({
    companyName: '',
    keyPartners: '',
    keyActivities: '',
    keyResources: '',
    valuePropositions: '',
    customerRelationships: '',
    channels: '',
    customerSegments: '',
    costStructure: '',
    revenueStreams: '',
  });

  const canvasRef = useRef<HTMLDivElement>(null);

  const handleInputChange = (field: keyof BMCData, value: string) => {
    setData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleGenerateCanvas = () => {
    // Validate that at least one field is filled
    const hasContent = Object.values(data).some((val) => val.trim().length > 0);
    if (!hasContent) {
      alert('Please fill in at least one section before generating the canvas.');
      return;
    }
    setIsCanvasView(true);
  };

  const handleBackToEdit = () => {
    setIsCanvasView(false);
  };

  const handleDownloadPDF = async () => {
    if (!canvasRef.current) return;

    try {
      // Create canvas from the DOM element
      const canvas = await html2canvas(canvasRef.current, {
        backgroundColor: '#f8fafc',
        scale: 2,
        logging: false,
      });

      // Create PDF
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4',
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();

      // Calculate dimensions to maintain aspect ratio
      const imgWidth = pdfWidth - 20;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
      pdf.save('business-model-canvas.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
      {!isCanvasView ? (
        // Form View
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-slate-900 mb-2">
              Business Model Canvas Generator
            </h1>
            <p className="text-slate-600">
              Fill in each section of your business model with detailed information
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            {/* Company Name Section */}
            <div className="mb-8 pb-8 border-b-2 border-slate-200">
              <label className="text-lg font-bold text-slate-900 mb-3 block">
                Company Name
              </label>
              <input
                type="text"
                value={data.companyName}
                onChange={(e) => handleInputChange('companyName', e.target.value)}
                placeholder="Enter your company name"
                className="w-full p-4 border-2 border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
              />
            </div>

            {/* BMC Sections Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {/* Key Partners */}
              <div className="flex flex-col">
                <label className="text-sm font-semibold text-slate-700 mb-2">
                  Key Partners
                </label>
                <textarea
                  value={data.keyPartners}
                  onChange={(e) =>
                    handleInputChange('keyPartners', e.target.value)
                  }
                  placeholder="Who are your key partners? Suppliers, partners, alliances..."
                  className="flex-1 p-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  rows={4}
                />
              </div>

              {/* Key Activities */}
              <div className="flex flex-col">
                <label className="text-sm font-semibold text-slate-700 mb-2">
                  Key Activities
                </label>
                <textarea
                  value={data.keyActivities}
                  onChange={(e) =>
                    handleInputChange('keyActivities', e.target.value)
                  }
                  placeholder="What are the most important activities? Production, service, etc..."
                  className="flex-1 p-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  rows={4}
                />
              </div>

              {/* Key Resources */}
              <div className="flex flex-col">
                <label className="text-sm font-semibold text-slate-700 mb-2">
                  Key Resources
                </label>
                <textarea
                  value={data.keyResources}
                  onChange={(e) =>
                    handleInputChange('keyResources', e.target.value)
                  }
                  placeholder="What resources do you need? Physical, intellectual, human, financial..."
                  className="flex-1 p-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  rows={4}
                />
              </div>

              {/* Value Propositions */}
              <div className="flex flex-col">
                <label className="text-sm font-semibold text-slate-700 mb-2">
                  Value Propositions
                </label>
                <textarea
                  value={data.valuePropositions}
                  onChange={(e) =>
                    handleInputChange('valuePropositions', e.target.value)
                  }
                  placeholder="What value do you deliver to customers? Problems solved, needs met..."
                  className="flex-1 p-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  rows={4}
                />
              </div>

              {/* Customer Relationships */}
              <div className="flex flex-col">
                <label className="text-sm font-semibold text-slate-700 mb-2">
                  Customer Relationships
                </label>
                <textarea
                  value={data.customerRelationships}
                  onChange={(e) =>
                    handleInputChange('customerRelationships', e.target.value)
                  }
                  placeholder="How do you interact with customers? Service, community, engagement..."
                  className="flex-1 p-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  rows={4}
                />
              </div>

              {/* Channels */}
              <div className="flex flex-col">
                <label className="text-sm font-semibold text-slate-700 mb-2">
                  Channels
                </label>
                <textarea
                  value={data.channels}
                  onChange={(e) => handleInputChange('channels', e.target.value)}
                  placeholder="How do you reach customers? Direct, web, stores, partners..."
                  className="flex-1 p-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  rows={4}
                />
              </div>

              {/* Customer Segments */}
              <div className="flex flex-col">
                <label className="text-sm font-semibold text-slate-700 mb-2">
                  Customer Segments
                </label>
                <textarea
                  value={data.customerSegments}
                  onChange={(e) =>
                    handleInputChange('customerSegments', e.target.value)
                  }
                  placeholder="Who are your customers? Specific groups, demographics, segments..."
                  className="flex-1 p-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  rows={4}
                />
              </div>

              {/* Cost Structure */}
              <div className="flex flex-col">
                <label className="text-sm font-semibold text-slate-700 mb-2">
                  Cost Structure
                </label>
                <textarea
                  value={data.costStructure}
                  onChange={(e) =>
                    handleInputChange('costStructure', e.target.value)
                  }
                  placeholder="What are the main costs? Fixed, variable, salaries, infrastructure..."
                  className="flex-1 p-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  rows={4}
                />
              </div>

              {/* Revenue Streams */}
              <div className="flex flex-col">
                <label className="text-sm font-semibold text-slate-700 mb-2">
                  Revenue Streams
                </label>
                <textarea
                  value={data.revenueStreams}
                  onChange={(e) =>
                    handleInputChange('revenueStreams', e.target.value)
                  }
                  placeholder="How do you make money? Sales, subscriptions, licensing..."
                  className="flex-1 p-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  rows={4}
                />
              </div>
            </div>

            {/* Generate Button */}
            <div className="flex justify-center">
              <button
                onClick={handleGenerateCanvas}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-200 transform hover:scale-105"
              >
                Generate Canvas
              </button>
            </div>
          </div>
        </div>
      ) : (
        // Canvas View
        <div className="max-w-7xl mx-auto">
          {/* Header with Controls */}
          <div className="mb-6">
            <h1 className="text-4xl font-bold text-slate-900 mb-2">
              {data.companyName || 'Business Model Canvas'}
            </h1>
            <div className="flex justify-between items-center mt-4">
              <p className="text-slate-600">Business Model Canvas</p>
              <div className="flex gap-4">
                <button
                  onClick={handleDownloadPDF}
                  className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Download size={20} />
                  Download PDF
                </button>
                <button
                  onClick={handleBackToEdit}
                  className="flex items-center gap-2 px-6 py-2 bg-slate-600 text-white font-semibold rounded-lg hover:bg-slate-700 transition-colors"
                >
                  <Edit size={20} />
                  Back to Edit
                </button>
              </div>
            </div>
          </div>

          {/* Canvas Container */}
          <div
            ref={canvasRef}
            className="bg-white p-8"
          >
            <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(5, 1fr)' }}>
              {/* ROW 1: Top 5 Sections - Equal Heights */}

              {/* Key Partners - Blue */}
              <div className="border-2 border-blue-400 rounded-xl p-6 bg-blue-50 min-h-64 overflow-y-auto">
                <h3 className="font-bold text-sm text-blue-900 mb-4 uppercase tracking-wider">
                  Key Partners
                </h3>
                <p className="text-sm text-blue-800 whitespace-pre-wrap leading-relaxed">
                  {data.keyPartners || '—'}
                </p>
              </div>

              {/* Key Activities - Green */}
              <div className="border-2 border-green-400 rounded-xl p-6 bg-green-50 min-h-64 overflow-y-auto">
                <h3 className="font-bold text-sm text-green-900 mb-4 uppercase tracking-wider">
                  Key Activities
                </h3>
                <p className="text-sm text-green-800 whitespace-pre-wrap leading-relaxed">
                  {data.keyActivities || '—'}
                </p>
              </div>

              {/* Value Propositions - Yellow */}
              <div className="border-2 border-yellow-400 rounded-xl p-6 bg-yellow-50 min-h-64 overflow-y-auto">
                <h3 className="font-bold text-sm text-yellow-900 mb-4 uppercase tracking-wider">
                  Value Proposition
                </h3>
                <p className="text-sm text-yellow-800 whitespace-pre-wrap leading-relaxed">
                  {data.valuePropositions || '—'}
                </p>
              </div>

              {/* Customer Relationships - Purple */}
              <div className="border-2 border-purple-400 rounded-xl p-6 bg-purple-50 min-h-64 overflow-y-auto">
                <h3 className="font-bold text-sm text-purple-900 mb-4 uppercase tracking-wider">
                  Customer Relationships
                </h3>
                <p className="text-sm text-purple-800 whitespace-pre-wrap leading-relaxed">
                  {data.customerRelationships || '—'}
                </p>
              </div>

              {/* Customer Segments - Cyan */}
              <div className="border-2 border-cyan-400 rounded-xl p-6 bg-cyan-50 min-h-64 overflow-y-auto">
                <h3 className="font-bold text-sm text-cyan-900 mb-4 uppercase tracking-wider">
                  Customer Segments
                </h3>
                <p className="text-sm text-cyan-800 whitespace-pre-wrap leading-relaxed">
                  {data.customerSegments || '—'}
                </p>
              </div>

              {/* ROW 2: Key Resources + Channels + Revenue Streams - Equal Heights */}

              {/* Key Resources - Orange (1 column) */}
              <div className="border-2 border-orange-400 rounded-xl p-6 bg-orange-50 min-h-48 overflow-y-auto">
                <h3 className="font-bold text-sm text-orange-900 mb-4 uppercase tracking-wider">
                  Key Resources
                </h3>
                <p className="text-sm text-orange-800 whitespace-pre-wrap leading-relaxed">
                  {data.keyResources || '—'}
                </p>
              </div>

              {/* Channels - Pink (3 columns) */}
              <div className="col-span-3 border-2 border-pink-400 rounded-xl p-6 bg-pink-50 min-h-48 overflow-y-auto">
                <h3 className="font-bold text-sm text-pink-900 mb-4 uppercase tracking-wider">
                  Channels
                </h3>
                <p className="text-sm text-pink-800 whitespace-pre-wrap leading-relaxed">
                  {data.channels || '—'}
                </p>
              </div>

              {/* Revenue Streams - Emerald (1 column) */}
              <div className="border-2 border-emerald-400 rounded-xl p-6 bg-emerald-50 min-h-48 overflow-y-auto">
                <h3 className="font-bold text-sm text-emerald-900 mb-4 uppercase tracking-wider">
                  Revenue Streams
                </h3>
                <p className="text-sm text-emerald-800 whitespace-pre-wrap leading-relaxed">
                  {data.revenueStreams || '—'}
                </p>
              </div>

              {/* ROW 3: Cost Structure - Full Width */}

              {/* Cost Structure - Red (5 columns full width) */}
              <div className="col-span-5 border-2 border-red-400 rounded-xl p-6 bg-red-50 min-h-44 overflow-y-auto">
                <h3 className="font-bold text-sm text-red-900 mb-4 uppercase tracking-wider">
                  Cost Structure
                </h3>
                <p className="text-sm text-red-800 whitespace-pre-wrap leading-relaxed">
                  {data.costStructure || '—'}
                </p>
              </div>
            </div>
          </div>

          {/* Mobile view note */}
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-700">
            💡 Tip: Use the "Download PDF" button to save your canvas for sharing or
            printing.
          </div>
        </div>
      )}
    </div>
  );
}
