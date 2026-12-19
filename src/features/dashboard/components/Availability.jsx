import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDashboardNavigation } from "./DashboardNavigationContext";
import UpcommingCalls from "./UpcommingCalls";
import "./Availability.css";

const weekdays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const bookedCalls = [
  {
    name: "Ananya Rao",
    date: "2026-10-21",
    time: "6:00 PM",
    type: "Voice",
  },
  {
    name: "Mamaearth",
    date: "2026-10-22",
    time: "2:00 PM",
    type: "Video",
  },
];

const formatDateKey = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate(),
  ).padStart(2, "0")}`;

const parseDateKey = (dateKey) => {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
};

const isDateInRange = (date, start, end) => date >= start && date <= end;

const formatShortDate = (dateKey) =>
  parseDateKey(dateKey).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

const getCalendarDates = (month) => {
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const leadingDays = (new Date(year, monthIndex, 1).getDay() + 6) % 7;
  const cellCount = Math.ceil((leadingDays + daysInMonth) / 7) * 7;

  return Array.from({ length: cellCount }, (_, index) => {
    const date = new Date(year, monthIndex, index - leadingDays + 1);
    return {
      date,
      dateKey: formatDateKey(date),
      inCurrentMonth: date.getMonth() === monthIndex,
    };
  });
};

const getUnavailableRange = (startDate, endDate, unavailableDays) =>
  unavailableDays.find(
    (period) =>
      period.startDate &&
      period.endDate &&
      period.startDate <= endDate &&
      period.endDate >= startDate,
  );

const timeOptions = Array.from({ length: 33 }, (_, index) => {
  const totalMinutes = 6 * 60 + index * 30;
  const hour = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const period = hour < 12 ? "AM" : "PM";

  return `${hour % 12 || 12}:${String(minutes).padStart(2, "0")} ${period}`;
});

const recommendedRules = {
  break: "15 min",
  notice: "24 hours",
  horizon: "30 days ahead",
};

const createInitialHours = () =>
  Object.fromEntries(
    weekdays.map((day) => [
      day,
      {
        enabled: day !== "Sunday",
        slots:
          day === "Sunday"
            ? []
            : [
                { start: "10:00 AM", end: "1:00 PM" },
                { start: "3:00 PM", end: "6:00 PM" },
              ],
      },
    ]),
  );

const RuleSelect = ({ label, name, value, options, onChange }) => (
  <label>
    <span>{label}</span>
    <select value={value} onChange={(event) => onChange(name, event.target.value)}>
      {options.map((option) => (
        <option key={option}>{option}</option>
      ))}
    </select>
  </label>
);

const TimePicker = ({ label, value, inUseTimes, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const pickerRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const closeOnOutsideClick = (event) => {
      if (!pickerRef.current?.contains(event.target)) setIsOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !menuRef.current) return;
    const selectedOption = menuRef.current.querySelector(
      '[aria-selected="true"]',
    );
    if (selectedOption) {
      menuRef.current.scrollTop =
        selectedOption.offsetTop - selectedOption.clientHeight * 2;
    }
  }, [isOpen, value]);

  return (
    <div className="availability-time-picker" ref={pickerRef}>
      <button
        className="availability-time-picker__trigger"
        type="button"
        aria-label={`${label}: ${value}`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span>{value}</span>
        <i className="fa-solid fa-chevron-down" aria-hidden="true" />
      </button>
      {isOpen && (
        <div className="availability-time-picker__menu">
          <div
            className="availability-time-picker__options"
            role="listbox"
            aria-label={label}
            ref={menuRef}
          >
            {timeOptions.map((time) => {
              const isSelected = time === value;
              const isInUse = !isSelected && inUseTimes.includes(time);

              return (
                <button
                  className={`availability-time-picker__option${
                    isSelected ? " availability-time-picker__option--selected" : ""
                  }`}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  aria-disabled={isInUse}
                  disabled={isInUse}
                  key={time}
                  onClick={() => {
                    onChange(time);
                    setIsOpen(false);
                  }}
                >
                  <span>{time}</span>
                  {isInUse && (
                    <span className="availability-time-picker__in-use">
                      In use
                    </span>
                  )}
                  {isSelected && (
                    <i className="fa-solid fa-check" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
          <p className="availability-time-picker__hint">
            Times already in your hours are greyed out.
          </p>
        </div>
      )}
    </div>
  );
};

const AvailabilityHeader = ({
  timezone,
  onTimezoneChange,
  saved,
  saving,
  onSave,
  onBack,
}) => (
  <header className="availability-page__top">
    <div className="availability-page__heading">
      <button
        className="availability-page__back"
        type="button"
        onClick={onBack}
      >
        <i className="fa-solid fa-arrow-left" aria-hidden="true" />
        Bookings
      </button>
      <h1 className="availability-page__title" id="availability-title">
        Availability
      </h1>
      <p className="availability-page__subtitle">
        Set when people can book you, and what your calls cost.
      </p>
    </div>
    <div className="availability-page__actions">
      <label className="availability-page__timezone">
        <i className="fa-regular fa-clock" aria-hidden="true" />
        <span className="visually-hidden">Timezone</span>
        <select value={timezone} onChange={onTimezoneChange}>
          <option>Asia/Kolkata (IST)</option>
          <option>Asia/Dubai (GST)</option>
          <option>Europe/London (GMT)</option>
          <option>America/New_York (ET)</option>
        </select>
       
      </label>
      <button
        className="availability-page__save"
        type="button"
        disabled={saving || saved}
        onClick={onSave}
      >
        {saving ? "Saving..." : "Save availability"}
      </button>
    </div>
  </header>
);

const TimeSlot = ({ day, slot, index, slots, onChange, onRemove }) => {
  const inUseTimes = slots
    .filter((_, slotIndex) => slotIndex !== index)
    .flatMap((otherSlot) => [otherSlot.start, otherSlot.end]);

  return (
    <div className="availability-slot">
      <TimePicker
        label={`${day} start time`}
        value={slot.start}
        inUseTimes={inUseTimes}
        onChange={(value) => onChange(day, index, "start", value)}
      />
      <span className="availability-slot__separator">–</span>
      <TimePicker
        label={`${day} end time`}
        value={slot.end}
        inUseTimes={inUseTimes}
        onChange={(value) => onChange(day, index, "end", value)}
      />
      {index > 0 && (
        <button
          className="availability-slot__remove"
          type="button"
          aria-label={`Remove ${day} time slot`}
          onClick={() => onRemove(day, index)}
        >
          <i className="fa-solid fa-xmark" aria-hidden="true" />
        </button>
      )}
    </div>
  );
};

const AvailabilityDayRow = ({
  day,
  dayHours,
  onToggle,
  onSlotChange,
  onSlotRemove,
  onAddSlot,
  onCopy,
}) => (
  <div className="availability-day">
    <label className="availability-day__name">
      <input
        type="checkbox"
        checked={dayHours.enabled}
        onChange={(event) => onToggle(day, event.target.checked)}
      />
      <span>{day}</span>
    </label>
    <div className="availability-day__slots">
      {dayHours.enabled ? (
        dayHours.slots.map((slot, index) => (
          <TimeSlot
            key={`${day}-${index}`}
            day={day}
            slot={slot}
            index={index}
            slots={dayHours.slots}
            onChange={onSlotChange}
            onRemove={onSlotRemove}
          />
        ))
      ) : (
        <span className="availability-day__unavailable">Unavailable</span>
      )}
      {dayHours.enabled && (
        <button
          className="availability-day__add"
          type="button"
          aria-label={`Add time slot for ${day}`}
          onClick={() => onAddSlot(day)}
        >
          <i className="fa-solid fa-plus" aria-hidden="true" />
        </button>
      )}
    </div>
    <button
      className="availability-day__copy"
      type="button"
      disabled={!dayHours.enabled}
      onClick={() => onCopy(day)}
    >
      Copy
    </button>
  </div>
);

const CopyHoursDialog = ({
  sourceDay,
  sourceSlots,
  targetDays,
  selectedDays,
  dayHours,
  onToggleDay,
  onCancel,
  onConfirm,
}) => {
  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") onCancel();
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [onCancel]);

  const hoursSummary = sourceSlots
    .map((slot) => `${slot.start} – ${slot.end}`)
    .join(", ");

  return (
    <div
      className="availability-copy-dialog__backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      <section
        className="availability-copy-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="availability-copy-title"
        aria-describedby="availability-copy-summary"
      >
        <h2 id="availability-copy-title">Copy {sourceDay}’s hours to</h2>
        <p
          className="availability-copy-dialog__summary"
          id="availability-copy-summary"
        >
          {hoursSummary}
        </p>
        <div className="availability-copy-dialog__days">
          {targetDays.map((day) => (
            <label className="availability-copy-dialog__day" key={day}>
              <input
                type="checkbox"
                checked={selectedDays.includes(day)}
                onChange={() => onToggleDay(day)}
              />
              <span>{day}</span>
              {!dayHours[day].enabled && (
                <span className="availability-copy-dialog__enable-note">
                  Turns it on
                </span>
              )}
            </label>
          ))}
        </div>
        <p className="availability-copy-dialog__note">
          Replaces the hours on the days you pick.
        </p>
        <div className="availability-copy-dialog__actions">
          <button
            className="availability-copy-dialog__cancel"
            type="button"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            className="availability-copy-dialog__confirm"
            type="button"
            disabled={selectedDays.length === 0}
            onClick={onConfirm}
          >
            Copy to {selectedDays.length}{" "}
            {selectedDays.length === 1 ? "day" : "days"}
          </button>
        </div>
      </section>
    </div>
  );
};

const UnavailableDaysDialog = ({
  month,
  startDate,
  endDate,
  note,
  unavailableDays,
  onMonthChange,
  onDateSelect,
  onNoteChange,
  onCancel,
  onConfirm,
}) => {
  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") onCancel();
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [onCancel]);

  const calendarDates = getCalendarDates(month);
  const selectedEnd = endDate || startDate;
  const rangeUnavailable =
    startDate &&
    selectedEnd &&
    getUnavailableRange(startDate, selectedEnd, unavailableDays);
  const selectedDays =
    startDate && endDate
      ? Math.round(
          (parseDateKey(endDate) - parseDateKey(startDate)) /
            (24 * 60 * 60 * 1000),
        ) + 1
      : 0;
  const callsInRange = bookedCalls.filter(
    (call) =>
      startDate &&
      endDate &&
      isDateInRange(call.date, startDate, selectedEnd),
  );
  const monthName = month.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
  const existingRanges = unavailableDays.filter(
    (period) =>
      period.startDate &&
      parseDateKey(period.startDate).getMonth() === month.getMonth() &&
      parseDateKey(period.startDate).getFullYear() === month.getFullYear(),
  );

  const selectDate = (dateKey) => {
    if (getUnavailableRange(dateKey, dateKey, unavailableDays)) return;

    if (!startDate || endDate) {
      onDateSelect(dateKey, "");
      return;
    }

    if (dateKey < startDate) {
      onDateSelect(dateKey, "");
      return;
    }

    if (getUnavailableRange(startDate, dateKey, unavailableDays)) {
      onDateSelect(dateKey, "");
      return;
    }

    onDateSelect(startDate, dateKey);
  };

  return (
    <div
      className="availability-unavailable-dialog__backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      <section
        className="availability-unavailable-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="unavailable-dialog-title"
      >
        <header className="availability-unavailable-dialog__header">
          <div>
            <h2 id="unavailable-dialog-title">Add unavailable days</h2>
            <p>
              Select a start and end date. No one can book you on these days.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onCancel}
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </header>

        <div className="availability-calendar">
          <div className="availability-calendar__header">
            <button
              type="button"
              aria-label="Previous month"
              onClick={() =>
                onMonthChange(
                  new Date(month.getFullYear(), month.getMonth() - 1, 1),
                )
              }
            >
              <i className="fa-solid fa-chevron-left" aria-hidden="true" />
            </button>
            <h3>{monthName}</h3>
            <button
              type="button"
              aria-label="Next month"
              onClick={() =>
                onMonthChange(
                  new Date(month.getFullYear(), month.getMonth() + 1, 1),
                )
              }
            >
              <i className="fa-solid fa-chevron-right" aria-hidden="true" />
            </button>
          </div>

          <div className="availability-calendar__grid">
            {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((day) => (
              <span className="availability-calendar__weekday" key={day}>
                {day}
              </span>
            ))}
            {calendarDates.map(({ date, dateKey, inCurrentMonth }) => {
              if (!inCurrentMonth) {
                return (
                  <span
                    className="availability-calendar__blank"
                    key={dateKey}
                  />
                );
              }

              const isUnavailable = Boolean(
                getUnavailableRange(dateKey, dateKey, unavailableDays),
              );
              const isSelected =
                dateKey === startDate || dateKey === endDate;
              const isBetween =
                startDate &&
                endDate &&
                dateKey > startDate &&
                dateKey < endDate;

              return (
                <button
                  className={`availability-calendar__date${
                    isSelected ? " availability-calendar__date--selected" : ""
                  }${
                    isBetween ? " availability-calendar__date--in-range" : ""
                  }${
                    isUnavailable
                      ? " availability-calendar__date--unavailable"
                      : ""
                  }`}
                  type="button"
                  key={dateKey}
                  disabled={isUnavailable}
                  aria-label={date.toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                  aria-pressed={isSelected || Boolean(isBetween)}
                  onClick={() => selectDate(dateKey)}
                >
                  {date.getDate()}
                </button>
              );
            })}
          </div>

          {existingRanges.map((period) => (
            <p className="availability-calendar__unavailable-note" key={period.id}>
              {period.month} {period.dates} is already unavailable
              {period.title ? ` (${period.title})` : ""}.
            </p>
          ))}
        </div>

        {startDate && !endDate ? (
          <p className="availability-unavailable-dialog__summary">
            <i className="fa-regular fa-calendar" aria-hidden="true" />
            Select an end date to complete the range.
          </p>
        ) : selectedDays > 0 ? (
          <p className="availability-unavailable-dialog__summary">
            <i className="fa-regular fa-calendar" aria-hidden="true" />
            {formatShortDate(startDate)}
            {selectedEnd !== startDate && ` – ${formatShortDate(selectedEnd)}`}
            {" · "}
            {selectedDays} {selectedDays === 1 ? "day" : "days"} unavailable
          </p>
        ) : null}

        <label className="availability-unavailable-dialog__note">
          <span>Note for yourself (optional)</span>
          <input
            type="text"
            value={note}
            onChange={(event) => onNoteChange(event.target.value)}
            placeholder="e.g. Travelling"
          />
        </label>

        {callsInRange.length > 0 && (
          <section className="availability-unavailable-dialog__conflicts">
            <h3>
              <i
                className="fa-solid fa-triangle-exclamation"
                aria-hidden="true"
              />
              {callsInRange.length} booked{" "}
              {callsInRange.length === 1 ? "call falls" : "calls fall"} on
              these days
            </h3>
            {callsInRange.map((call) => (
              <p key={`${call.name}-${call.date}`}>
                <strong>{call.name}</strong>
                <span>
                  {formatShortDate(call.date)} · {call.time} · {call.type}
                </span>
              </p>
            ))}
            <small>
              These calls stay booked. If you can’t make one, cancel it from
              Upcoming — they’ll get your booking link to pick another time.
            </small>
          </section>
        )}

        <footer className="availability-unavailable-dialog__actions">
          <button
            className="availability-unavailable-dialog__cancel"
            type="button"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            className="availability-unavailable-dialog__confirm"
            type="button"
            disabled={!startDate || !endDate || Boolean(rangeUnavailable)}
            onClick={onConfirm}
          >
            Add unavailable days
          </button>
        </footer>
      </section>
    </div>
  );
};

const WeeklyHoursCard = ({ hours, handlers }) => (
  <section className="availability-card availability-weekly">
    <header className="availability-card__header">
      <h2>Weekly hours</h2>
      <p>
        Set when you’re free. Fans and brands book from these hours — you
        approve every request. Brand calls follow your AI agent’s hours while
        it’s on.
      </p>
    </header>
    <div className="availability-weekly__days">
      {weekdays.map((day) => (
        <AvailabilityDayRow
          key={day}
          day={day}
          dayHours={hours[day]}
          {...handlers}
        />
      ))}
    </div>
    <p className="availability-weekly__note">
      <i className="fa-solid fa-shield-halved" aria-hidden="true" />
      <span>
        Changes to your hours only apply to new bookings — calls already booked
        won’t change. Every request needs your approval, and unanswered
        requests expire after 48h or 2h before the call.
      </span>
    </p>
  </section>
);

const UnavailableDaysCard = ({ days, onAdd, onRemove }) => (
  <section className="availability-card availability-unavailable">
    <header className="availability-card__header">
      <h2>Unavailable days</h2>
      <p>
        No one can book you on these days. If your AI agent is on, it still
        takes brand calls.
      </p>
    </header>
    <div className="availability-unavailable__list">
      {days.map((day) => (
        <article className="availability-unavailable__item" key={day.id}>
          <div className="availability-unavailable__date">
            {day.month && <span>{day.month}</span>}
            <strong>{day.dates}</strong>
          </div>
          <div className="availability-unavailable__details">
            <strong>{day.title}</strong>
            <span>Unavailable all day</span>
          </div>
          <button
            className="availability-unavailable__remove"
            type="button"
            aria-label={`Remove unavailable dates ${day.dates}`}
            onClick={() => onRemove(day.id)}
          >
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
        </article>
      ))}
    </div>
    <button
      className="availability-unavailable__add"
      type="button"
      onClick={onAdd}
    >
      <i className="fa-solid fa-plus" aria-hidden="true" />
      Add unavailable days
    </button>
  </section>
);

const BookingRulesCard = ({ rules, onChange, onReset }) => (
  <section className="availability-card availability-rules">
    <header className="availability-card__header">
      <h2>Booking rules</h2>
      <p>Recommended settings — most creators keep these.</p>
    </header>
    <div className="availability-rules__list">
      <RuleSelect
        label="Break between calls"
        name="break"
        value={rules.break}
        options={["0 min", "15 min", "30 min", "60 min"]}
        onChange={onChange}
      />
      <RuleSelect
        label="Notice before a booking"
        name="notice"
        value={rules.notice}
        options={["1 hour", "12 hours", "24 hours", "48 hours"]}
        onChange={onChange}
      />
      <RuleSelect
        label="Book up to"
        name="horizon"
        value={rules.horizon}
        options={[
          "7 days ahead",
          "14 days ahead",
          "30 days ahead",
          "60 days ahead",
        ]}
        onChange={onChange}
      />
      <button
        className="availability-rules__reset"
        type="button"
        onClick={onReset}
      >
        Reset to recommended
      </button>
    </div>
  </section>
);

const BookingPageLink = ({ copied, error, onCopy }) => (
  <aside className="availability-link" aria-label="Your booking page">
    <i className="fa-solid fa-globe" aria-hidden="true" />
    <span className="availability-link__label">
      <span>Your booking page</span>
      <strong>creator.link/aisha</strong>
    </span>
    <button type="button" onClick={onCopy}>
      {copied ? "Copied" : "Copy"}
    </button>
    {error && (
      <span className="availability-link__error" role="status">
        {error}
      </span>
    )}
    <a
      href="https://creator.link/aisha"
      target="_blank"
      rel="noreferrer"
      aria-label="Open your booking page"
    >
      <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
      Open
    </a>
  </aside>
);

const UnsavedChangesDialog = ({
  saving,
  onDiscard,
  onSaveAndLeave,
  onKeepEditing,
}) => {
  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape" && !saving) onKeepEditing();
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [onKeepEditing, saving]);

  return (
    <div
      className="availability-leave-dialog__backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !saving) onKeepEditing();
      }}
    >
      <section
        className="availability-leave-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="availability-leave-title"
        aria-describedby="availability-leave-description"
      >
        <h2 id="availability-leave-title">
          Save changes to availability?
        </h2>
        <p id="availability-leave-description">
          You changed your weekly hours. If you leave now, these changes won’t
          be saved.
        </p>
        <div className="availability-leave-dialog__actions">
          <button
            className="availability-leave-dialog__discard"
            type="button"
            disabled={saving}
            onClick={onDiscard}
          >
            Discard
          </button>
          <button
            className="availability-leave-dialog__save"
            type="button"
            disabled={saving}
            onClick={onSaveAndLeave}
          >
            {saving ? "Saving..." : "Save and leave"}
          </button>
        </div>
        <button
          className="availability-leave-dialog__keep-editing"
          type="button"
          disabled={saving}
          onClick={onKeepEditing}
        >
          Keep editing
        </button>
      </section>
    </div>
  );
};

const Availability = () => {
  const navigate = useNavigate();
  const dashboardNavigation = useDashboardNavigation();
  const [hours, setHours] = useState(createInitialHours);
  const [timezone, setTimezone] = useState("Asia/Kolkata (IST)");
  const [unavailableDays, setUnavailableDays] = useState([
    {
      id: 1,
      dates: "15–18",
      title: "Travelling",
      month: "Oct",
      startDate: "2026-10-15",
      endDate: "2026-10-18",
    },
  ]);
  const [unavailableDialogOpen, setUnavailableDialogOpen] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState(new Date(2026, 9, 1));
  const [unavailableStartDate, setUnavailableStartDate] =
    useState("2026-10-20");
  const [unavailableEndDate, setUnavailableEndDate] =
    useState("2026-10-22");
  const [unavailableNote, setUnavailableNote] = useState("Goa shoot");
  const [rules, setRules] = useState(recommendedRules);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showUpcomingCalls, setShowUpcomingCalls] = useState(false);
  const [leaveDialogOpen, setLeaveDialogOpen] = useState(false);
  const [pendingNavigation, setPendingNavigation] = useState(null);
  const [saveToastVisible, setSaveToastVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");
  const [copySourceDay, setCopySourceDay] = useState(null);
  const [copyTargets, setCopyTargets] = useState([]);
  const hasUnsavedChangesRef = useRef(false);
  const savingRef = useRef(false);
  const saveTimeoutRef = useRef(null);

  useEffect(
    () => () => {
      window.clearTimeout(saveTimeoutRef.current);
    },
    [],
  );

  useEffect(() => {
    if (!saveToastVisible) return undefined;
    const timeout = window.setTimeout(() => setSaveToastVisible(false), 3500);
    return () => window.clearTimeout(timeout);
  }, [saveToastVisible]);

  const markUnsaved = () => {
    hasUnsavedChangesRef.current = true;
    setSaved(false);
    setSaveToastVisible(false);
  };

  const saveAvailability = (onComplete) => {
    if (savingRef.current || saved) return;

    savingRef.current = true;
    setSaving(true);
    saveTimeoutRef.current = window.setTimeout(() => {
      savingRef.current = false;
      hasUnsavedChangesRef.current = false;
      setSaving(false);
      setSaved(true);
      setSaveToastVisible(true);
      onComplete?.();
    }, 800);
  };

  useEffect(() => {
    if (!dashboardNavigation) return undefined;

    return dashboardNavigation.registerNavigationGuard((path) => {
      if (savingRef.current) return;
      if (hasUnsavedChangesRef.current) {
        setPendingNavigation(path);
        setLeaveDialogOpen(true);
        return;
      }

      navigate(path);
    });
  }, [dashboardNavigation, navigate]);

  const updateDay = (day, updates) => {
    setHours((current) => ({
      ...current,
      [day]: { ...current[day], ...updates },
    }));
    markUnsaved();
  };

  const updateSlot = (day, slotIndex, key, value) => {
    setHours((current) => ({
      ...current,
      [day]: {
        ...current[day],
        slots: current[day].slots.map((slot, index) =>
          index === slotIndex ? { ...slot, [key]: value } : slot,
        ),
      },
    }));
    markUnsaved();
  };

  const openCopyDialog = (sourceDay) => {
    setCopySourceDay(sourceDay);
    setCopyTargets(
      weekdays.filter(
        (day) =>
          day !== sourceDay && !["Saturday", "Sunday"].includes(day),
      ),
    );
  };

  const closeCopyDialog = () => {
    setCopySourceDay(null);
    setCopyTargets([]);
  };

  const toggleCopyTarget = (day) => {
    setCopyTargets((current) =>
      current.includes(day)
        ? current.filter((target) => target !== day)
        : [...current, day],
    );
  };

  const confirmCopyHours = () => {
    if (!copySourceDay || copyTargets.length === 0) return;

    setHours((current) =>
      copyTargets.reduce(
        (updated, day) => ({
          ...updated,
          [day]: {
            ...current[day],
            enabled: true,
            slots: current[copySourceDay].slots.map((slot) => ({ ...slot })),
          },
        }),
        current,
      ),
    );
    markUnsaved();
    closeCopyDialog();
  };

  const changeDayEnabled = (day, enabled) => {
    const slots = hours[day].slots;
    updateDay(day, {
      enabled,
      ...(enabled && slots.length === 0
        ? { slots: [{ start: "10:00 AM", end: "1:00 PM" }] }
        : {}),
    });
  };

  const addTimeSlot = (day) => {
    updateDay(day, {
      slots: [...hours[day].slots, { start: "10:00 AM", end: "1:00 PM" }],
    });
  };

  const removeTimeSlot = (day, slotIndex) => {
    updateDay(day, {
      slots: hours[day].slots.filter((_, index) => index !== slotIndex),
    });
  };

  const updateRule = (name, value) => {
    setRules((current) => ({ ...current, [name]: value }));
    markUnsaved();
  };

  const openUnavailableDaysDialog = () => {
    setUnavailableDialogOpen(true);
  };

  const closeUnavailableDaysDialog = () => {
    setUnavailableDialogOpen(false);
  };

  const addUnavailableDays = () => {
    const endDate = unavailableEndDate || unavailableStartDate;
    if (
      !unavailableStartDate ||
      getUnavailableRange(
        unavailableStartDate,
        endDate,
        unavailableDays,
      )
    ) {
      return;
    }

    const start = parseDateKey(unavailableStartDate);
    const end = parseDateKey(endDate);
    const startMonth = start.toLocaleDateString("en-US", { month: "short" });
    const endMonth = end.toLocaleDateString("en-US", { month: "short" });
    const dates =
      start.getMonth() === end.getMonth()
        ? `${start.getDate()}–${end.getDate()}`
        : `${start.getDate()} ${startMonth}–${end.getDate()} ${endMonth}`;

    setUnavailableDays((current) => [
      ...current,
      {
        id: Date.now(),
        dates,
        title: unavailableNote.trim() || "Unavailable",
        month: startMonth,
        startDate: unavailableStartDate,
        endDate,
      },
    ]);
    markUnsaved();
    setUnavailableDialogOpen(false);

    const nextStart = new Date(end);
    nextStart.setDate(nextStart.getDate() + 1);
    setUnavailableStartDate(formatDateKey(nextStart));
    setUnavailableEndDate("");
    setCalendarMonth(
      new Date(nextStart.getFullYear(), nextStart.getMonth(), 1),
    );
    setUnavailableNote("");
  };

  const removeUnavailableDays = (id) => {
    setUnavailableDays((current) =>
      current.filter((day) => day.id !== id),
    );
    markUnsaved();
  };

  const requestLeave = () => {
    if (dashboardNavigation) {
      dashboardNavigation.requestNavigation("/dashboard");
      return;
    }
    navigate("/dashboard");
  };

  const discardAndLeave = () => {
    hasUnsavedChangesRef.current = false;
    setLeaveDialogOpen(false);
    navigate(pendingNavigation || "/dashboard");
    setPendingNavigation(null);
  };

  const saveAndLeave = () => {
    saveAvailability(() => {
      setLeaveDialogOpen(false);
      navigate(pendingNavigation || "/dashboard");
      setPendingNavigation(null);
    });
  };

  const keepEditing = () => {
    setLeaveDialogOpen(false);
    setPendingNavigation(null);
  };

  const copyBookingLink = async () => {
    try {
      await navigator.clipboard.writeText("https://creator.link/aisha");
      setCopied(true);
      setCopyError("");
    } catch (error) {
      console.error("Could not copy the booking page link.", error);
      setCopied(false);
      setCopyError("Copy unavailable. Use creator.link/aisha");
    }
  };

  const dayHandlers = {
    onToggle: changeDayEnabled,
    onSlotChange: updateSlot,
    onSlotRemove: removeTimeSlot,
    onAddSlot: addTimeSlot,
    onCopy: openCopyDialog,
  };

  if (showUpcomingCalls) {
    return (
      <main className="dashboard-layout__content">
        <UpcommingCalls />
      </main>
    );
  }

  return (
    <main className="dashboard-layout__content">
      <section className="availability-page" aria-labelledby="availability-title">
        <AvailabilityHeader
          timezone={timezone}
          onTimezoneChange={(event) => {
            setTimezone(event.target.value);
            markUnsaved();
          }}
          saved={saved}
          saving={saving}
          onSave={() => saveAvailability(() => setShowUpcomingCalls(true))}
          onBack={requestLeave}
        />

        <div className="availability-layout">
          <WeeklyHoursCard hours={hours} handlers={dayHandlers} />
          <div className="availability-side">
            <UnavailableDaysCard
              days={unavailableDays}
              onAdd={openUnavailableDaysDialog}
              onRemove={removeUnavailableDays}
            />
            <BookingRulesCard
              rules={rules}
              onChange={updateRule}
              onReset={() => {
                setRules(recommendedRules);
                markUnsaved();
              }}
            />
          </div>
        </div>
      </section>

      <BookingPageLink
        copied={copied}
        error={copyError}
        onCopy={copyBookingLink}
      />
      {saveToastVisible && (
        <div
          className="availability-save-toast"
          role="status"
          aria-live="polite"
        >
          <i className="fa-solid fa-check" aria-hidden="true" />
          <span>
            Availability saved. Your booked calls stay as they are.
          </span>
        </div>
      )}
      {copySourceDay && (
        <CopyHoursDialog
          sourceDay={copySourceDay}
          sourceSlots={hours[copySourceDay].slots}
          targetDays={weekdays.filter((day) => day !== copySourceDay)}
          selectedDays={copyTargets}
          dayHours={hours}
          onToggleDay={toggleCopyTarget}
          onCancel={closeCopyDialog}
          onConfirm={confirmCopyHours}
        />
      )}
      {unavailableDialogOpen && (
        <UnavailableDaysDialog
          month={calendarMonth}
          startDate={unavailableStartDate}
          endDate={unavailableEndDate}
          note={unavailableNote}
          unavailableDays={unavailableDays}
          onMonthChange={setCalendarMonth}
          onDateSelect={(startDate, endDate) => {
            setUnavailableStartDate(startDate);
            setUnavailableEndDate(endDate);
          }}
          onNoteChange={setUnavailableNote}
          onCancel={closeUnavailableDaysDialog}
          onConfirm={addUnavailableDays}
        />
      )}
      {leaveDialogOpen && (
        <UnsavedChangesDialog
          saving={saving}
          onDiscard={discardAndLeave}
          onSaveAndLeave={saveAndLeave}
          onKeepEditing={keepEditing}
        />
      )}
    </main>
  );
};

export default Availability;
