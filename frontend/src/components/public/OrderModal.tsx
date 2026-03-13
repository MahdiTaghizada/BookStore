import { useState } from 'react';
import toast from 'react-hot-toast';
import { ordersApi } from '../../api/orders';
import type { BookDetailDto } from '../../types';
import Modal from '../ui/Modal';

interface Props {
  book: BookDetailDto;
  open: boolean;
  onClose: () => void;
}

export default function OrderModal({ book, open, onClose }: Props) {
  const phonePrefix = '+994';
  const initialPhoneValue = `${phonePrefix} `;
  const [phone, setPhone] = useState(initialPhoneValue);
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const finalPrice = book.discountPrice ?? book.regularPrice;

  // +994 XX XXX XX XX formatını məcburi saxla.
  const formatPhone = (value: string) => {
    let digits = value.replace(/\D/g, '');
    if (digits.startsWith('994')) {
      digits = digits.slice(3);
    }

    const localDigits = digits.slice(0, 9);
    const parts = [
      localDigits.slice(0, 2),
      localDigits.slice(2, 5),
      localDigits.slice(5, 7),
      localDigits.slice(7, 9),
    ].filter(Boolean);

    return parts.length > 0 ? `${phonePrefix} ${parts.join(' ')}` : initialPhoneValue;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    setPhone(formatted);
  };

  const localDigitCount = phone.replace(/\D/g, '').replace(/^994/, '').length;
  const remainingDigits = 9 - localDigitCount;
  const isPhoneValid = /^\+994 \d{2} \d{3} \d{2} \d{2}$/.test(phone);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) {
      toast.error('Telefon nömrəsini daxil edin');
      return;
    }
    if (!isPhoneValid) {
      toast.error('Telefon nömrəsi tam daxil edilməyib');
      return;
    }
    setLoading(true);
    try {
      await ordersApi.createOrder({
        bookId: book.id,
        customerPhone: phone.trim(),
        customerNote: note.trim() || undefined,
      });
      setSuccess(true);
      toast.success('Sifarişiniz uğurla qeydə alındı!');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Xəta baş verdi');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setPhone(initialPhoneValue);
    setNote('');
    setSuccess(false);
    onClose();
  };

  return (
    <Modal open={open} onClose={handleClose} title="Sifariş ver">
      {success ? (
        <div className="text-center py-6">
          <div className="mx-auto w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
            <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h4 className="text-lg font-semibold mb-2">Sifariş qəbul edildi!</h4>
          <p className="text-sm text-gray-600 mb-4">Sizinlə tezliklə əlaqə saxlanılacaq.</p>
          <button onClick={handleClose} className="btn-primary">Bağla</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="bg-gray-50 rounded-lg p-3 flex items-center justify-between">
            <div>
              <p className="font-medium text-sm">{book.title}</p>
              {book.authorName && <p className="text-xs text-gray-500">{book.authorName}</p>}
            </div>
            <span className="font-bold text-primary-600">{finalPrice.toFixed(2)} ₼</span>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Telefon nömrəsi *</label>
            <input
              type="text"
              inputMode="numeric"
              className={`input-field ${phone && !isPhoneValid ? 'border-amber-400 focus:ring-amber-400' : ''}`}
              placeholder="+994 50 123 45 67"
              value={phone}
              onChange={handlePhoneChange}
              onFocus={() => {
                if (!phone) {
                  setPhone(initialPhoneValue);
                }
              }}
              maxLength={17}
              required
            />
            {!isPhoneValid && (
              <p className="text-xs text-amber-600 mt-1">
                {remainingDigits > 0
                  ? `${remainingDigits} rəqəm qalıb`
                  : 'Nömrə +994 50 123 45 67 formatında olmalıdır'}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Qeyd (ixtiyari)</label>
            <textarea
              className="input-field"
              rows={3}
              placeholder="Əlavə qeydləriniz..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? 'Göndərilir...' : 'Sifarişi təsdiqlə'}
          </button>
        </form>
      )}
    </Modal>
  );
}
