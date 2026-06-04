import { IonChip, IonLabel } from '@ionic/react';
import { LISTING_CATEGORIES, type ListingCategory } from '@/models';

interface CategoryChipsProps {
  selected?: ListingCategory;
  onSelect: (category?: ListingCategory) => void;
}

export function CategoryChips({ selected, onSelect }: CategoryChipsProps) {
  const isAll = !selected;
  return (
    <div className="flex gap-2 flex-wrap mb-5">
      <IonChip
        outline={!isAll}
        color={isAll ? 'primary' : 'medium'}
        onClick={() => onSelect(undefined)}
      >
        <IonLabel>All</IonLabel>
      </IonChip>
      {LISTING_CATEGORIES.map((category) => {
        const active = selected === category;
        return (
          <IonChip
            key={category}
            outline={!active}
            color={active ? 'primary' : 'medium'}
            onClick={() => onSelect(category)}
          >
            <IonLabel>{category}</IonLabel>
          </IonChip>
        );
      })}
    </div>
  );
}
