import { eventData } from './event-data'

export function mergeEventData(baseData: any, overrides: any) {
    if (!overrides) return baseData;

    const data = JSON.parse(JSON.stringify(baseData)); // Deep clone

    // Map groom and bride names
    if (overrides.groom_name) {
        // Find and replace in runtime.vm
        if (data.runtime?.vm) {
            // Logic to find components with default name and replace
            // ol2c2tnp: { specials: { tag: "h4", text: "Văn Quang" } }
            // g4fncid7: { specials: { tag: "h4", text: '...Trần Văn Quang...' } }
            if (data.runtime.vm.ol2c2tnp?.specials) {
                data.runtime.vm.ol2c2tnp.specials.text = overrides.groom_name;
            }
            if (data.runtime.vm.g4fncid7?.specials) {
                data.runtime.vm.g4fncid7.specials.text = `<span style="font-weight: 400;">${overrides.groom_name}<br></span>`;
            }
            if (data.runtime.vm.ol2c2tnp?.specials) {
                data.runtime.vm.ol2c2tnp.specials.text = overrides.groom_name;
            }
        }
    }

    if (overrides.bride_name) {
        if (data.runtime?.vm) {
            if (data.runtime.vm.b76qoyx7?.specials) {
                data.runtime.vm.b76qoyx7.specials.text = overrides.bride_name;
            }
            if (data.runtime.vm.qlsnljs2?.specials) {
                data.runtime.vm.qlsnljs2.specials.text = `<span style="font-weight: 400;">${overrides.bride_name}<br></span>`;
            }
        }
    }

    // Map wedding date
    if (overrides.wedding_date) {
        // Date is in t3w8zxif: { specials: { text: "31.10<br>2025<br>" } }
        // We might need to split the date if it's in string format
        if (data.runtime?.vm?.t3w8zxif?.specials) {
            data.runtime.vm.t3w8zxif.specials.text = overrides.wedding_date.replace(/\./g, '<br>');
        }
    }

    return data;
}

export function processHtml(html: string, overrides: any) {
    if (!overrides) return html;

    let processed = html;

    if (overrides.groom_name) {
        processed = processed.replace(/Trần Văn Quang/g, overrides.groom_name);
        processed = processed.replace(/Văn Quang/g, overrides.groom_name);
    }

    if (overrides.bride_name) {
        processed = processed.replace(/Nguyễn Thị Huệ Chi/g, overrides.bride_name);
        processed = processed.replace(/Huệ Chi/g, overrides.bride_name);
    }

    if (overrides.wedding_date) {
        // Default is 31.10.2025 or variations
        processed = processed.replace(/31\.10/g, overrides.wedding_date.split('.')[0] + '.' + overrides.wedding_date.split('.')[1]);
        processed = processed.replace(/2025/g, overrides.wedding_date.split('.')[2] || '2025');
    }

    return processed;
}
