import MuscleGroupRegistryForm from '@/components/forms/fitness/muscle-group-registry.form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import type { CatalogMuscleGroup } from '@/types/application/fitness/catalog';
import { lang } from '@erag/lang-sync-inertia/react';
import { Head } from '@inertiajs/react';
import { Modal } from '@inertiaui/modal-react';
import { XIcon } from 'lucide-react';

type CloseActionType = {
    close: () => void;
};

type Props = {
    muscleGroup: CatalogMuscleGroup;
};

export default function EditMuscleGroup({ muscleGroup }: Readonly<Props>) {
    const { __ } = lang();

    return (
        <>
            <Head title={__('muscle_group_pages.form.title')}>
                <meta name="description" content={__('muscle_group_pages.form.description')} />
            </Head>

            <Modal
                title={__('muscle_group_pages.form.title')}
                description={__('muscle_group_pages.form.description')}
                scroll="inside"
            >
                {({ close }: Readonly<CloseActionType>) => (
                    <Card>
                        <CardContent>
                            <MuscleGroupRegistryForm muscleGroup={muscleGroup} closeAction={close} />
                        </CardContent>
                        <CardFooter>
                            <Button onClick={close} variant="secondary">
                                <XIcon aria-hidden data-icon="inline-start" />
                                {__('muscle_group_pages.form.cancel_action')}
                            </Button>
                        </CardFooter>
                    </Card>
                )}
            </Modal>
        </>
    );
}
