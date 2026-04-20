import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Upload, WandSparkles, Save, Trash2, ArrowLeft, ShieldCheck } from 'lucide-react';
import {
  validateAndNormalizePlans,
  BROCHURE_AI_OUTPUT_TEMPLATE,
  FLOORPLAN_EXTRACTION_PROMPT,
} from '../utils/floorPlanSchema';
import {
  saveAdminFloorPlans,
  clearAdminFloorPlans,
  loadAdminFloorPlans,
} from '../utils/floorPlanStorage';

const ADMIN_PIN = 'admin123';

export default function AdminFloorPlansPage() {
  const [pin, setPin] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [imageDataUrl, setImageDataUrl] = useState('');
  const [embedBlueprint, setEmbedBlueprint] = useState(true);
  const [jsonOutput, setJsonOutput] = useState(BROCHURE_AI_OUTPUT_TEMPLATE);
  const [status, setStatus] = useState('');
  const [errors, setErrors] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const existingPlansCount = Object.keys(loadAdminFloorPlans() || {}).length;

  const unlock = (e) => {
    e.preventDefault();
    if (pin === ADMIN_PIN) {
      setIsUnlocked(true);
      setStatus('Admin access granted.');
      setErrors([]);
      return;
    }
    setStatus('');
    setErrors(['Invalid admin PIN']);
  };

  const onChooseImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    const reader = new FileReader();
    reader.onload = () => setImageDataUrl(typeof reader.result === 'string' ? reader.result : '');
    reader.readAsDataURL(file);
    setStatus(`Selected ${file.name}`);
    setErrors([]);
  };

  const generateFromImage = async () => {
    if (!imageFile) {
      setErrors(['Please upload a floor-plan image first.']);
      setStatus('');
      return;
    }

    setIsGenerating(true);
    setErrors([]);
    setStatus('Running AI extraction from image...');

    try {
      const formData = new FormData();
      formData.append('image', imageFile);
      formData.append('prompt', FLOORPLAN_EXTRACTION_PROMPT);

      const response = await fetch('/api/admin/floorplans/extract', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errPayload = await response.json().catch(() => ({}));
        const detail = errPayload.details ? `: ${errPayload.details}` : '';
        const modelInfo = errPayload.triedModels ? ` | tried: ${errPayload.triedModels.join(', ')}` : '';
        throw new Error((errPayload.error || `Extractor API failed (${response.status})`) + detail + modelInfo);
      }

      const data = await response.json();
      setJsonOutput(JSON.stringify(data, null, 2));
      setStatus('AI extraction completed. Validate and save plans.');
    } catch (error) {
      setStatus('');
      setErrors([
        `AI extraction unavailable: ${error.message}`,
        'Check backend terminal logs and .env settings, then retry.',
      ]);
    } finally {
      setIsGenerating(false);
    }
  };

  const validateAndSave = () => {
    let parsed;
    try {
      parsed = JSON.parse(jsonOutput);
    } catch (error) {
      setStatus('');
      setErrors([`Invalid JSON: ${error.message}`]);
      return;
    }

    const result = validateAndNormalizePlans(parsed);
    if (!result.plans) {
      setStatus('');
      setErrors(result.errors);
      return;
    }

    const plansToSave = Object.fromEntries(
      Object.entries(result.plans).map(([unitId, plan]) => [
        unitId,
        embedBlueprint && imageDataUrl ? { ...plan, backgroundImage: imageDataUrl } : plan,
      ]),
    );

    saveAdminFloorPlans(plansToSave);
    setStatus(`Saved ${Object.keys(plansToSave).length} plan(s). Live apartments page is now updated.`);
    setErrors(result.errors);
  };

  const clearAll = () => {
    clearAdminFloorPlans();
    setStatus('All admin-generated plans were removed.');
    setErrors([]);
  };

  if (!isUnlocked) {
    return (
      <div className="min-h-screen bg-primary-dark text-white flex items-center justify-center px-6">
        <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-6">
          <Link to="/" className="inline-flex items-center gap-2 text-accent-gold mb-4">
            <ArrowLeft size={16} />
            Back
          </Link>
          <h1 className="text-2xl font-light mb-2">Admin Floor Plan Console</h1>
          <p className="text-sm text-gray-400 mb-5">Enter admin PIN to continue.</p>
          <form onSubmit={unlock} className="space-y-3">
            <input
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              type="password"
              className="w-full rounded-xl bg-primary-dark border border-white/20 p-3 text-sm outline-none focus:border-accent-gold"
              placeholder="Admin PIN"
            />
            <button type="submit" className="w-full rounded-full bg-accent-gold text-primary-dark py-2 font-medium">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck size={16} />
                Unlock
              </span>
            </button>
          </form>
          {errors.length > 0 && <p className="mt-3 text-sm text-red-300">{errors[0]}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary-dark text-white px-6 md:px-12 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-light">Admin Floor Plan Console</h1>
            <p className="text-sm text-gray-400 mt-1">Upload brochure floor image, extract with AI, validate and publish.</p>
          </div>
          <Link to="/apartments" className="px-4 py-2 border border-white/20 rounded-full text-sm hover:bg-white/10">
            View Apartments Page
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm mb-2">1) Upload Floor Plan Image</p>
            <label className="flex items-center justify-center gap-2 w-full rounded-xl border border-dashed border-white/25 p-4 cursor-pointer hover:border-accent-gold">
              <Upload size={16} />
              <span className="text-sm">{imageFile ? imageFile.name : 'Choose image'}</span>
              <input type="file" accept="image/*" className="hidden" onChange={onChooseImage} />
            </label>

            {imagePreview && (
              <div className="mt-4 rounded-xl overflow-hidden border border-white/10">
                <img src={imagePreview} alt="Uploaded floor plan" className="w-full h-[280px] object-contain bg-black/20" />
              </div>
            )}

            <button
              onClick={generateFromImage}
              disabled={isGenerating}
              className="mt-4 w-full rounded-full bg-accent-gold text-primary-dark py-2 font-medium disabled:opacity-60"
            >
              <span className="inline-flex items-center gap-2">
                <WandSparkles size={16} />
                {isGenerating ? 'Generating...' : 'Generate JSON from Image (AI)'}
              </span>
            </button>
            <label className="mt-3 flex items-center gap-2 text-xs text-gray-300">
              <input
                type="checkbox"
                checked={embedBlueprint}
                onChange={(e) => setEmbedBlueprint(e.target.checked)}
              />
              Embed uploaded image as floor-map blueprint background
            </label>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm mb-2">2) Validate + Publish Floor Plans</p>
            <textarea
              value={jsonOutput}
              onChange={(e) => setJsonOutput(e.target.value)}
              className="w-full min-h-[340px] rounded-xl bg-primary-dark border border-white/20 p-3 text-xs outline-none focus:border-accent-gold"
            />
            <div className="mt-4 flex flex-col sm:flex-row gap-3">
              <button onClick={validateAndSave} className="flex-1 rounded-full bg-accent-gold text-primary-dark py-2 font-medium">
                <span className="inline-flex items-center gap-2">
                  <Save size={16} />
                  Validate and Publish
                </span>
              </button>
              <button onClick={clearAll} className="flex-1 rounded-full border border-white/25 py-2 font-medium hover:bg-white/10">
                <span className="inline-flex items-center gap-2">
                  <Trash2 size={16} />
                  Clear Published Plans
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-sm text-gray-300">Published plan sets: {existingPlansCount}</p>
          {status && <p className="text-sm text-green-400 mt-1">{status}</p>}
          {errors.length > 0 && (
            <div className="mt-2 text-sm text-red-300 space-y-1">
              {errors.slice(0, 6).map((err) => <p key={err}>{err}</p>)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
