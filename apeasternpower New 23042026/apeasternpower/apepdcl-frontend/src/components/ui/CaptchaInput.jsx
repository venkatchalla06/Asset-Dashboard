import React, { useState, useEffect, useCallback, forwardRef, useImperativeHandle } from 'react';
import axiosInstance from '../../api/axiosInstance';
import Input from './Input';
import { cn } from '../../lib/utils';

/**
 * @param {boolean} [showLabel=true] — set false when the parent form supplies the column label (aligned grids).
 * @param {boolean} [compact=false] — single horizontal strip: captcha image + answer field (same height).
 */
const CaptchaInput = forwardRef(({ value, onChange, error, showLabel = true, compact = false }, ref) => {
  const [captchaSvg, setCaptchaSvg] = useState('');

  const loadCaptcha = useCallback(async () => {
    try {
      const res = await axiosInstance.get('/captcha/generate', { responseType: 'text' });
      setCaptchaSvg(res.data);
    } catch {
      setCaptchaSvg('');
    }
  }, []);

  useEffect(() => { loadCaptcha(); }, [loadCaptcha]);

  useImperativeHandle(ref, () => ({
    refresh: loadCaptcha
  }));

  if (!captchaSvg) {
    return (
      <div className={cn('w-full rounded-lg border border-dashed border-neutral-200 bg-neutral-50', compact ? 'h-11' : 'h-16')} aria-hidden />
    );
  }

  const inner = (
    <div
      className={cn(
        'flex gap-2 min-w-0',
        compact ? 'items-stretch h-11' : 'items-center bg-neutral-50 p-2 rounded-xl border border-neutral-200',
      )}
    >
      <div
        className={cn(
          'flex items-center justify-center bg-white border border-neutral-200 rounded-lg overflow-hidden cursor-pointer shrink-0',
          compact ? 'h-11 w-[6.25rem]' : 'flex-1 h-[42px]',
        )}
        dangerouslySetInnerHTML={{ __html: captchaSvg }}
        onClick={loadCaptcha}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); loadCaptcha(); } }}
        role="button"
        tabIndex={0}
        title="Click to refresh captcha"
      />
      <div className={cn('min-w-0', compact ? 'flex-1' : 'flex-[1.5]')}>
        <Input
          name="captcha"
          value={value}
          onChange={e => onChange(e.target.value.replace(/\s/g, '').toUpperCase())}
          placeholder="Result"
          required
          aria-label="Captcha result"
          className={cn('h-11', compact && 'rounded-lg')}
          wrapperClass="gap-0"
        />
      </div>
    </div>
  );

  return (
    <div className={cn('w-full min-w-0', !compact && 'animate-fade-in', showLabel && 'flex flex-col gap-1')}>
      {showLabel && (
        <label className="text-xs font-semibold uppercase tracking-wide text-neutral-600">
          Verification <span className="text-danger-500">*</span>
        </label>
      )}
      {inner}
      {error && <p className="text-xs text-danger-600 mt-1">{error}</p>}
    </div>
  );
});

CaptchaInput.displayName = 'CaptchaInput';

export default CaptchaInput;
