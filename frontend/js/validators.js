/**
 * The function `validateTitle` checks if a given title meets certain criteria and returns an error
 * message if it doesn't.
 * @param value - The `value` parameter represents the title of a task that needs to be validated. The
 * function `validateTitle` checks this title against a set of validation rules to ensure it meets
 * certain criteria before being used in a task management system.
 * @param [tasks] - Tasks is an array of objects representing tasks. Each task object has a `title`
 * property that contains the title of the task. The `validateTitle` function takes a `value` (which is
 * the title to be validated) and an optional `tasks` array as parameters. The function checks if
 * @returns The `validateTitle` function returns different error messages based on the input value and
 * tasks array provided. If there are any validation errors, such as missing title, title being only
 * numbers, title length less than 3 characters, or if the title already exists in the tasks array,
 * then the corresponding error message is returned. If no validation errors are found, it returns
 * `null`.
 */
export function validateTitle(value, tasks = []) {
  if (!Array.isArray(tasks)) return "Erreur données";

  if (!value) return "Le titre est obligatoire";

  if (/^\d+$/.test(value)) {
    return "Le titre ne peut pas être uniquement des chiffres";
  }

  if (value.length < 3) {
    return "Minimum 3 caractères";
  }

  const exists = tasks.some(
    (t) => t.title.toLowerCase() === value.toLowerCase()
  );

  if (exists) return "Cette tâche existe déjà";

  return null;
}