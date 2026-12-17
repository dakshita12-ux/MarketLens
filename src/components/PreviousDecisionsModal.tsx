import { X, RotateCcw, Trash2, Calendar, MapPin } from 'lucide-react';
import { DecisionRecord, Language } from '../types';
import { SAMPLE_CROPS } from '../data/crops';

interface PreviousDecisionsModalProps {
  records: DecisionRecord[];
  lang: Language;
  onClose: () => void;
  onUseAgain: (record: DecisionRecord) => void;
  onDeleteRecord: (id: string) => void;
}

export function PreviousDecisionsModal({
  records,
  lang,
  onClose,
  onUseAgain,
  onDeleteRecord,
}: PreviousDecisionsModalProps) {
  const isHi = lang === 'hi';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 backdrop-blur-xs p-4">
      <div
        id="previous-decisions-modal"
        className="bg-white rounded-3xl max-w-lg w-full max-h-[85vh] flex flex-col shadow-2xl border border-stone-200 overflow-hidden"
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-stone-100 flex items-center justify-between bg-stone-50">
          <div>
            <h3 className="font-extrabold text-lg text-stone-900">
              {isHi ? 'पुराने निर्णय इतिहास' : 'Previous Saved Decisions'}
            </h3>
            <p className="text-xs text-stone-500">
              {isHi ? 'पिछले परिणाम देखें या दोबारा उपयोग करें' : 'Review past simulations or clone previous inputs'}
            </p>
          </div>
          <button
            id="close-history-modal-btn"
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="p-5 overflow-y-auto flex-1 space-y-3">
          {records.length === 0 ? (
            <div className="text-center py-12 text-stone-400">
              <div className="text-4xl mb-2">📋</div>
              <p className="font-semibold text-sm">
                {isHi ? 'कोई सुरक्षित निर्णय नहीं मिला।' : 'No saved decisions yet.'}
              </p>
              <p className="text-xs text-stone-400 mt-1">
                {isHi ? 'गणना के बाद "निर्णय सुरक्षित करें" बटन दबाएं।' : 'Tap "Save Decision" on the recommendation card to save.'}
              </p>
            </div>
          ) : (
            records.map(record => {
              const crop = SAMPLE_CROPS.find(c => c.id === record.input.cropId) || SAMPLE_CROPS[0];
              const recommended = record.scenarios.find(s => s.id === record.recommendedScenarioId) || record.scenarios[0];

              return (
                <div
                  id={`history-card-${record.id}`}
                  key={record.id}
                  className="p-4 rounded-2xl border border-stone-200 bg-stone-50/50 hover:bg-stone-50 transition-all space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{crop.icon}</span>
                      <div>
                        <div className="font-extrabold text-sm text-stone-900">
                          {record.input.quantity} {record.input.unit}{' '}
                          {isHi ? crop.hindiName : crop.name}
                        </div>
                        <div className="text-[11px] text-stone-500 flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-stone-400" />
                          {new Date(record.createdAt).toLocaleDateString(isHi ? 'hi-IN' : 'en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </div>
                      </div>
                    </div>

                    <button
                      id={`delete-history-${record.id}`}
                      type="button"
                      onClick={() => onDeleteRecord(record.id)}
                      className="p-1.5 text-stone-400 hover:text-rose-600 transition-colors cursor-pointer"
                      title={isHi ? 'हटाएं' : 'Delete'}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {recommended && (
                    <div className="p-2.5 bg-white rounded-xl border border-stone-200 text-xs flex items-center justify-between">
                      <div>
                        <span className="font-bold text-emerald-800">
                          🏆 {isHi ? recommended.hindiTitle : recommended.title}
                        </span>
                        <div className="text-[10px] text-stone-400 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3" />
                          {recommended.marketName}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] text-stone-500 uppercase font-bold">
                          {isHi ? 'अपेक्षित शुद्ध' : 'Net Return'}
                        </div>
                        <div className="font-black text-emerald-900 text-sm">
                          ₹{recommended.expectedNetIncome.toLocaleString('en-IN')}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="pt-1 flex justify-end">
                    <button
                      id={`use-again-${record.id}`}
                      type="button"
                      onClick={() => onUseAgain(record)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-700 hover:bg-emerald-800 text-white transition-colors cursor-pointer shadow-2xs"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{isHi ? 'दोबारा उपयोग करें' : 'Use Again'}</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
