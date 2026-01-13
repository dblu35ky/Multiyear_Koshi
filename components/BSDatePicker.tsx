
import React, { useState, useEffect } from 'react';
import { NEPALI_MONTHS, BS_YEARS } from '../constants';

interface BSDatePickerProps {
  label: string;
  value: string; // Format: YYYY/MM/DD
  onChange: (date: string) => void;
  required?: boolean;
}

const BSDatePicker: React.FC<BSDatePickerProps> = ({ label, value, onChange, required }) => {
  const [year, setYear] = useState('');
  const [month, setMonth] = useState('');
  const [day, setDay] = useState('');

  // Sync internal state with external value
  useEffect(() => {
    if (value && value.includes('/')) {
      const [vYear, vMonth, vDay] = value.split('/');
      setYear(vYear);
      setMonth(vMonth);
      setDay(vDay);
    }
  }, [value]);

  const handleDateChange = (newYear: string, newMonth: string, newDay: string) => {
    if (newYear && newMonth && newDay) {
      onChange(`${newYear}/${newMonth.padStart(2, '0')}/${newDay.padStart(2, '0')}`);
    } else {
      onChange('');
    }
  };

  return (
    <div className="space-y-1">
      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
        {label} {required && '*'}
      </label>
      <div className="grid grid-cols-3 gap-2">
        <select
          required={required}
          value={year}
          onChange={(e) => {
            setYear(e.target.value);
            handleDateChange(e.target.value, month, day);
          }}
          className="px-2 py-2.5 text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 bg-white"
        >
          <option value="">वर्ष</option>
          {BS_YEARS.map(y => <option key={y} value={y}>{y}</option>)}
        </select>

        <select
          required={required}
          value={month}
          onChange={(e) => {
            setMonth(e.target.value);
            handleDateChange(year, e.target.value, day);
          }}
          className="px-2 py-2.5 text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 bg-white"
        >
          <option value="">महिना</option>
          {NEPALI_MONTHS.map((m, idx) => (
            <option key={m} value={idx + 1}>{m}</option>
          ))}
        </select>

        <select
          required={required}
          value={day}
          onChange={(e) => {
            setDay(e.target.value);
            handleDateChange(year, month, e.target.value);
          }}
          className="px-2 py-2.5 text-sm rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 bg-white"
        >
          <option value="">गते</option>
          {Array.from({ length: 32 }, (_, i) => i + 1).map(d => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default BSDatePicker;
