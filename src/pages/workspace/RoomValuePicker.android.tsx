/** Keep unrelated text edits from rebuilding the room settings pickers on Android. */
import ValuePicker from '@components/ValuePicker';
import type {ValuePickerProps} from '@components/ValuePicker/types';

import React, {useLayoutEffect, useRef} from 'react';

function RoomValuePicker({ref, value, label, items, errorText, furtherDetails, shouldShowTooltips, onInputChange}: ValuePickerProps) {
    // FormProvider creates a new handler for every edit. Keep the picker connected to the latest committed form.
    const changeRef = useRef(onInputChange);
    useLayoutEffect(() => {
        changeRef.current = onInputChange;
    }, [onInputChange]);

    const selectValue = (nextValue: string | undefined) => changeRef.current?.(nextValue);

    return (
        <ValuePicker
            ref={ref}
            value={value}
            label={label}
            items={items}
            errorText={errorText}
            furtherDetails={furtherDetails}
            shouldShowTooltips={shouldShowTooltips}
            onInputChange={selectValue}
        />
    );
}

export default RoomValuePicker;
