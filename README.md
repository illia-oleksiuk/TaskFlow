# TaskFlow
Task management application built with React and TypeScript.

Веб-приложение для управления задачами на **React**, **TypeScript** и **Vite** со стилизацией через **Tailwind CSS**.

## Основные возможности
- Создание новых задач (`AddTaskForm`)
- Отображение списка задач и управление ими (`TaskItem`)
- Фильтрация задач (`FilterBar`)
- Состояние пустого списка (`EmptyState`)
- Логика управления задачами вынесена в кастомный хук `useTasks`

## Стек технологий
- **React** + **TypeScript**
- **Vite**
- **Tailwind CSS** + **PostCSS**
- **ESLint**

## Структура проекта
- `src/components/` — `AddTaskForm.tsx`, `EmptyState.tsx`, `FilterBar.tsx`, `TaskItem.tsx`
- `src/hooks/` — `useTasks.ts`
- `src/types.ts` — типы данных приложения
- `src/App.tsx` — корневой компонент

## Локальный запуск
```bash
npm install
npm run dev
