export interface FocusFlowSettings {
  pomodoroTime: number;
  shortBreak: number;
}

export const DEFAULT_SETTINGS: FocusFlowSettings = {
  pomodoroTime: 25,
  shortBreak: 5,
};

const SETTINGS_STORAGE_KEY = "focusflow-settings";

export function getFocusFlowSettings(): FocusFlowSettings {
  const savedSettings = localStorage.getItem(SETTINGS_STORAGE_KEY);
  if (!savedSettings) return DEFAULT_SETTINGS;

  let parsedSettings: unknown;
  try {
    parsedSettings = JSON.parse(savedSettings);
  } catch (error) {
    console.error("No se pudo leer la configuración guardada de FocusFlow.", error);
    return DEFAULT_SETTINGS;
  }

  if (typeof parsedSettings !== "object" || parsedSettings === null) {
    console.warn("La configuración guardada de FocusFlow no es válida.");
    return DEFAULT_SETTINGS;
  }

  const settings = parsedSettings as Partial<FocusFlowSettings>;
  return {
    pomodoroTime: isValidDuration(settings.pomodoroTime)
      ? settings.pomodoroTime
      : DEFAULT_SETTINGS.pomodoroTime,
    shortBreak: isValidDuration(settings.shortBreak)
      ? settings.shortBreak
      : DEFAULT_SETTINGS.shortBreak,
  };
}

function isValidDuration(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value > 0;
}
