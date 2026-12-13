/**
 * Script per generare i metadati degli esercizi dal dataset exercises-dataset
 * Esegue: npm run generate-exercise-metadata
 */

import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

interface ExerciseDatasetItem {
  id: string;
  name: string;
  category: string;
  body_part: string;
  equipment: string;
  instructions: { [lang: string]: string };
  instruction_steps?: { [lang: string]: string[] };
  muscle_group: string;
  secondary_muscles?: string[];
  target: string;
  media_id: string;
  image: string;
  gif_url: string;
  attribution: string;
  created_at: string;
}

const EXERCISES_DATASET_PATH = join(process.cwd(), 'public/exercises_dataset.json');
const METADATA_OUTPUT_PATH = join(process.cwd(), 'public/exercise-images-metadata.json');

function generateMetadata() {
  console.log('Caricamento dataset esercizi...');
  const rawData = readFileSync(EXERCISES_DATASET_PATH, 'utf-8');
  const exercises: ExerciseDatasetItem[] = JSON.parse(rawData);
  
  console.log(`Totale esercizi: ${exercises.length}`);

  const metadata = {
    generatedAt: new Date().toISOString(),
    totalExercises: exercises.length,
    exercises: exercises.reduce((acc, ex) => {
      acc[ex.id] = {
        exerciseId: ex.id,
        exerciseName: ex.name,
        imageUrl: `https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/images/${ex.id}-${ex.media_id}.jpg`,
        source: 'github',
        sourceUrl: `https://raw.githubusercontent.com/hasaneyldrm/exercises-dataset/main/videos/${ex.gif_url}`,
        attribution: ex.attribution,
        category: ex.category,
        target: ex.target,
        equipment: ex.equipment,
        mediaId: ex.media_id
      };
      return acc;
    }, {} as Record<string, any>)
  };

  writeFileSync(METADATA_OUTPUT_PATH, JSON.stringify(metadata, null, 2));
  console.log(`Metadati salvati in: ${METADATA_OUTPUT_PATH}`);
  
  return metadata;
}

generateMetadata();