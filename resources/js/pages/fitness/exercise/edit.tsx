import ExerciseRegistryForm from '@/components/forms/fitness/exercise-registry.form';
import type { CatalogExercise, CatalogMuscleGroup } from '@/types/application/fitness/catalog';
import { lang } from '@erag/lang-sync-inertia/react';
import { Head } from '@inertiajs/react';
import { Modal } from '@inertiaui/modal-react';

type Props = {
    exercise: CatalogExercise;
    muscleGroups: CatalogMuscleGroup[];
};

export default function EditExercise({ exercise, muscleGroups }: Readonly<Props>) {
    const { __ } = lang();

    return (
        <>
            <Head title={__('exercise_pages.form.title')}>
                <meta name="description" content={__('exercise_pages.form.description')} />
            </Head>
            <Modal
                title={__('exercise_pages.form.title')}
                description={__('exercise_pages.form.description')}
                scroll="inside"
            >
                <ExerciseRegistryForm exercise={exercise} muscleGroups={muscleGroups} />
            </Modal>
        </>
    );
}
