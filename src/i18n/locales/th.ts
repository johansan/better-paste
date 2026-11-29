/*
 * Better Paste - Plugin for Obsidian
 * Copyright (c) 2026 Johan Sanneblad
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
 */

import type { TranslationStrings } from '../types';

/** Thai. Keys and comments live in src/i18n/locales/en.ts. */
export const STRINGS_TH: TranslationStrings = {
    commands: {
        paste: 'วาง',
        pasteRaw: 'วางเป็นข้อความธรรมดา',
        cleanSelection: 'จัดระเบียบข้อความที่เลือก',
        cleanTerminal: 'จัดระเบียบผลลัพธ์เทอร์มินัล',
        cleanPdf: 'จัดระเบียบข้อความจาก PDF',
        fetchTitle: 'ดึงชื่อเรื่องของลิงก์',
        runSnippet: 'เรียกใช้ชุดคำสั่ง',
        commasInside: 'ย้ายจุลภาคเข้าไปในอัญประกาศ',
        commasOutside: 'ย้ายจุลภาคออกนอกอัญประกาศ',
        toggleCleanup: 'สลับการจัดระเบียบอัตโนมัติ'
    },

    notices: {
        prefix: 'Better Paste: {message}',
        cleanupOn: 'เปิดการประมวลผลอัตโนมัติแล้ว',
        cleanupOff: 'ปิดการประมวลผลอัตโนมัติแล้ว',
        selectTextFirst: 'เลือกข้อความก่อน',
        noLinkAtCursor: 'ย้ายเคอร์เซอร์ไปไว้บนลิงก์ก่อน',
        nothingToClean: 'ไม่มีอะไรให้จัดระเบียบ',
        clipboardFailed: 'อ่านคลิปบอร์ดไม่ได้',
        titleFailed: 'ดึงชื่อเรื่องไม่สำเร็จ',
        fetchingTitle: 'กำลังดึงชื่อเรื่อง...',
        fetchingTitles: 'กำลังดึงชื่อเรื่อง...',
        titlesFailed: { other: 'ดึงชื่อเรื่อง {count} รายการไม่สำเร็จ' },
        imagesFailed: { other: 'บันทึกรูปภาพ {count} รูปไม่สำเร็จ' },
        imagesFailedLinkKept: '{images} จึงคงลิงก์เดิมไว้',
        imagesFailedNothingPasted: '{images} จึงไม่ได้วางอะไรเลย',
        snippetsCopied: 'คัดลอกชุดคำสั่งแล้ว',
        snippetsCopyFailed: 'คัดลอกชุดคำสั่งไม่สำเร็จ'
    },

    settings: {
        exampleFallback: '{description} ตัวอย่าง: {example}',
        plainFallback: '{description} {example}',

        start: {
            heading: 'เกี่ยวกับ',
            whatsNewName: 'มีอะไรใหม่ใน Better Paste {version}',
            whatsNewDesc: 'สิ่งที่เปลี่ยนไปในรุ่นล่าสุด',
            whatsNewAliases: ['บันทึกการเปลี่ยนแปลง', 'การเปลี่ยนแปลง', 'รุ่น', 'อัปเดต', 'ประวัติ'],
            whatsNewButton: 'ดูการอัปเดตล่าสุด',
            showReleaseNotesName: 'แสดงหน้าต่างมีอะไรใหม่หลังอัปเดต',
            showReleaseNotesDesc: 'เปิดหน้าต่างมีอะไรใหม่หนึ่งครั้งหลังการอัปเดตแต่ละครั้ง',
            showReleaseNotesAliases: ['บันทึกรุ่น', 'มีอะไรใหม่', 'อัปเดต', 'หน้าต่าง', 'ป็อปอัป', 'การแจ้งเตือน'],
            supportName: 'สนับสนุนการพัฒนา',
            supportDesc: 'หาก Better Paste เป็นประโยชน์กับคุณ โปรดพิจารณาสนับสนุนการพัฒนา',
            supportAliases: ['สนับสนุน', 'บริจาค', 'กาแฟ', 'github'],
            sponsorButton: '❤️ สนับสนุน',
            coffeeButton: '☕️ เลี้ยงกาแฟ',
            pluginsName: 'ดูปลั๊กอินอื่นของฉัน',
            pluginsAliases: ['ปลั๊กอิน', 'notebook navigator', 'pixel perfect image', 'ผู้พัฒนา', 'เพิ่มเติม'],
            notebookNavigatorDesc: 'ตัวเรียกดูไฟล์และปฏิทินที่ดีกว่า',
            pixelPerfectImageDesc: 'ปรับขนาดภาพได้แม่นยำและอื่น ๆ'
        },

        behavior: {
            autoCleanName: 'จัดระเบียบทุกครั้งที่วาง',
            autoCleanDesc:
                'ใช้กฎกับการวางทุกครั้ง เมื่อปิดไว้ กฎจะทำงานเฉพาะผ่านคำสั่งของ Better Paste โน้ตแต่ละฉบับยกเว้นตัวเองได้ด้วยคุณสมบัติ "{property}: false" หรือเลือกให้จัดระเบียบได้ด้วย "{property}: true"',
            autoCleanAliases: ['อัตโนมัติ', 'เปิด', 'ปิด', 'โน้ต', 'ยกเว้น', 'คุณสมบัติ', 'frontmatter'],
            notePropertyName: 'คุณสมบัติของโน้ต',
            notePropertyDesc: 'คุณสมบัติที่เปิดหรือปิด Better Paste สำหรับโน้ตแต่ละฉบับ',
            notePropertyAliases: ['โน้ต', 'คุณสมบัติ', 'frontmatter', 'ยกเว้น', 'ปิด', 'เปิด', 'bp']
        },

        images: {
            heading: 'ไฟล์แนบ',
            fileModeName: 'ไฟล์ที่วาง',
            fileModeDesc:
                'เลือกว่าจะให้เกิดอะไรขึ้นเมื่อคุณวางไฟล์จากอุปกรณ์ เช่น PDF และภาพหน้าจอ "ไม่ต้องทำอะไร" จะปล่อยให้ Obsidian จัดการการวางเอง รวมถึงการแสดงตัวอย่างด้วย ส่วน "ลิงก์โดยไม่แสดงตัวอย่าง" จะลบเครื่องหมายตกใจออก',
            fileModeChoiceOff: 'ไม่ต้องทำอะไร',
            fileModeChoiceLink: 'ลิงก์โดยไม่แสดงตัวอย่าง',
            fileModeAliases: ['ไฟล์', 'ไฟล์แนบ', 'ตัวอย่าง', 'ฝัง', 'ลิงก์', 'pdf', 'ภาพหน้าจอ', 'เครื่องหมายตกใจ'],
            savingName: 'รูปภาพจากเว็บ',
            savingDesc:
                'เลือกว่าจะให้เกิดอะไรขึ้นเมื่อคุณวางลิงก์รูปภาพจากเว็บ "ไม่ต้องทำอะไร" จะปล่อยสิ่งที่วางไว้ตามเดิม "ลิงก์พร้อมแสดงตัวอย่าง" จะแสดงรูปภาพจากเว็บโดยตรง และ "ดาวน์โหลดพร้อมแสดงตัวอย่าง" จะบันทึกสำเนาลงในห้องนิรภัยของคุณ',
            savingDownloadDesc: 'โดยค่าเริ่มต้นชื่อไฟล์มาจากที่อยู่:',
            savingChoiceOff: 'ไม่ต้องทำอะไร',
            savingChoiceLink: 'ลิงก์พร้อมแสดงตัวอย่าง',
            savingChoiceDownload: 'ดาวน์โหลดพร้อมแสดงตัวอย่าง',
            savingAliases: ['ดาวน์โหลด', 'ลิงก์', 'ฝัง', 'ตัวอย่าง', 'url', 'เว็บ', 'ไฟล์แนบ', 'safari', 'ในเครื่อง', 'รูปภาพ', 'โฟลเดอร์'],
            sizeStyleName: 'ขนาดและสไตล์',
            sizeStyleDesc: 'เพิ่มความกว้างหรือคลาส CSS ให้รูปภาพที่วาง จะให้ใส่อัตโนมัติหรือเลือกเองแต่ละครั้งก็ได้',
            sizeStyleAliases: ['ขนาด', 'ความกว้าง', 'css', 'คลาส', 'สไตล์', 'ปรับขนาด', 'invert'],
            summarySize: 'ขนาด: {value}',
            summaryStyle: 'สไตล์: {value}',
            summaryAsk: 'ถาม',
            sizeChoiceName: 'ใช้ขนาดเมื่อวาง',
            sizeChoiceDesc: 'เพิ่มความกว้างให้ภาพฝังที่บันทึกทุกภาพ เช่น ![[photo.jpg|400]] คุณสมบัติความกว้างของโน้ตเองจะมีผลแทนค่านี้',
            sizeChoiceAliases: ['ขนาด', 'ความกว้าง', 'ขนาดภาพ', 'ปรับขนาด', 'ฝัง', '400'],
            sizeOptionsName: 'ตัวเลือกขนาด',
            sizeOptionsDesc: 'ความกว้างที่มีให้เลือกด้านบนและในกล่องโต้ตอบเมื่อวาง คั่นด้วยจุลภาค',
            classChoiceName: 'ใช้คลาส CSS เมื่อวาง',
            classChoiceDesc: 'เพิ่มคลาสให้ภาพฝังที่บันทึกทุกภาพ เช่น ![[photo.jpg#invert]] ธีมและสนิปเพ็ต CSS เป็นตัวกำหนดผลของคลาส',
            classChoiceAliases: ['css', 'คลาส', 'สนิปเพ็ต', 'invert', 'ธีม', 'ฟิลเตอร์', 'ฝัง'],
            classOptionsName: 'ตัวเลือกคลาส',
            classOptionsDesc: 'คลาสที่มีให้เลือกด้านบนและในกล่องโต้ตอบเมื่อวาง คั่นด้วยจุลภาค',
            choiceNone: 'ไม่ต้องทำอะไร',
            choiceAsk: 'ถามทุกครั้งที่วาง',
            nameFormatName: 'ชื่อไฟล์',
            customDesc:
                'ใช้ {{name}} แทนชื่อต้นทาง {{noteName}} แทนชื่อโน้ต {{property:xyz}} แทนคุณสมบัติใน frontmatter {{counter}} หรือ {{counter:2}} แทนตัวเลขที่เพิ่มขึ้น และรูปแบบวันที่ของ Moment เช่น YYYY-MM-DD',
            customScreenshotDesc:
                'ภาพหน้าจอไม่มีชื่อต้นทาง ดังนั้น {{name}} จึงกลายเป็น "Pasted image" พร้อมประทับเวลา เช่นเดียวกับใน Obsidian',
            namingInfoTitle: 'รูปแบบชื่อไฟล์มีผลเมื่อใด',
            namingInfoLead: 'สำคัญ! สิ่งที่ Better Paste ทำไม่ได้:',
            namingInfoExplorer: 'เปลี่ยนชื่อไฟล์ที่คุณคัดลอกใน Finder หรือ File Explorer แล้ววาง',
            namingInfoDrag: 'เปลี่ยนชื่อไฟล์ที่คุณลากเข้ามาในโน้ต',
            namingInfoMobile: 'ประมวลผลสิ่งที่วางด้วยคำสั่งวางของ Obsidian เองบนมือถือ ให้ใช้ "{command}" แทน',
            customMomentLink: 'รูปแบบ Moment',
            customExample: 'ตัวอย่าง: {value}',
            customExampleNote: 'โน้ตของฉัน',
            customAliases: [
                'ชื่อ',
                'ชื่อไฟล์',
                'วันที่',
                'moment',
                'YYYY',
                '{{name}}',
                'ตัวนับ',
                'คุณสมบัติ',
                'ชื่อโน้ต',
                'ภาพหน้าจอ',
                'เปลี่ยนชื่อ',
                'คลิปบอร์ด',
                'paste image rename'
            ],
            sizePropertyName: 'คุณสมบัติความกว้างรูปภาพ',
            sizePropertyDesc:
                'คุณสมบัติใน frontmatter ที่กำหนดความกว้างของรูปภาพที่วางลงในโน้ต เมื่อโน้ตมี "{property}: 400" รูปภาพที่วางจะกลายเป็น ![[photo.png|400]] เว้นว่างไว้เพื่อไม่ใส่ความกว้าง',
            sizePropertyAliases: ['ขนาด', 'frontmatter', 'คุณสมบัติ', 'ปรับขนาด']
        },

        links: {
            heading: 'ลิงก์',
            titlesName: 'ดึงชื่อเรื่องของลิงก์ที่วาง',
            titlesDesc:
                'การวางที่อยู่เว็บเพียงลำพังจะแทรกลิงก์ Markdown พร้อมชื่อหน้าเว็บ การวาง URL ของ Obsidian จะแทรกลิงก์พร้อมชื่อโน้ต หากมีข้อความที่เลือกไว้ ข้อความนั้นจะกลายเป็นป้ายกำกับและไม่มีการดึงชื่อเรื่อง',
            titlesAliases: ['ชื่อเรื่อง', 'หน้าเว็บ', 'เว็บไซต์', 'ลิงก์ markdown', 'ดาวน์โหลด'],
            titleFallbackName: 'เมื่อดึงชื่อเรื่องไม่ได้',
            titleFallbackDesc: 'สิ่งที่จะวางเมื่อดึงชื่อหน้าเว็บไม่ได้:',
            titleFallbackChoiceOff: 'ไม่ต้องทำอะไร',
            titleFallbackChoiceDomain: 'ลิงก์พร้อมชื่อโดเมน',
            titleFallbackChoiceAddress: 'ลิงก์พร้อมที่อยู่แบบเต็ม',
            titleFallbackAliases: ['ค่าสำรอง', 'ล้มเหลว', 'ไม่พบ', 'โดเมน', 'ชื่อเรื่อง', 'ลิงก์ markdown'],
            skipSitesName: 'ข้ามชื่อเรื่องสำหรับเว็บไซต์เหล่านี้',
            skipSitesDesc: 'วางลิงก์ไปยังเว็บไซต์เหล่านี้โดยไม่ดึงชื่อเรื่อง ใส่หนึ่งเว็บไซต์ต่อบรรทัด เช่น x.com ซึ่งรวมโดเมนย่อยด้วย',
            skipSitesAliases: ['ข้าม', 'ยกเว้น', 'ละเว้น', 'รายการบล็อก', 'เว็บไซต์', 'โดเมน'],
            skipSitesInvalid: 'เว็บไซต์ไม่ถูกต้อง: {values}',
            cleaningName: 'จัดระเบียบลิงก์ที่วาง',
            cleaningDesc: 'ลบพารามิเตอร์ติดตามออกจากลิงก์ที่วาง:',
            cleaningAliases: ['url', 'ติดตาม', 'utm', 'พารามิเตอร์', 'คิวรี', 'เว็บไซต์', 'โดเมน', 'youtube', 'ข้อยกเว้น'],
            removalsName: 'การลบพารามิเตอร์จากลิงก์',
            removalsDesc: 'พารามิเตอร์เพิ่มเติมเพื่อลบออกทุกที่หรือบนเว็บไซต์เฉพาะ',
            rulesCount: { other: '{count} รายการ' },
            builtInName: 'การลบที่มาพร้อมปลั๊กอิน',
            builtInDesc:
                'อัปเดตเมื่อ {date} ตัวกรองการติดตามที่ใช้กับทุกเว็บไซต์: {trackingCount} กฎเฉพาะเว็บไซต์: {siteCount} ลิงก์ที่มีลายเซ็นเข้ารหัสจะคงเดิมไม่เปลี่ยนแปลง',
            builtInButton: 'ดูรายการ',
            listName: 'รายการลบของคุณ',
            listDesc:
                'ลบพารามิเตอร์จากลิงก์ทั่วไปบนทุกเว็บไซต์โดยการป้อนชื่อพารามิเตอร์นั้นเพียงอย่างเดียว ตัวอย่างเช่น fbclid จะลบพารามิเตอร์ fbclid ทุกที่ที่ปรากฏ\n\nลบพารามิเตอร์เฉพาะบนเว็บไซต์เดียวด้วย "example.com | source, ref" วิธีนี้จะลบ source และ ref จาก example.com และโดเมนย่อยทั้งหมด ในขณะที่พารามิเตอร์อื่น ๆ ยังคงอยู่ เริ่มบรรทัดด้วย ! เพื่อปิดการลบที่มาพร้อมปลั๊กอินสำหรับเว็บไซต์นั้น ลิงก์ที่มีลายเซ็นเข้ารหัสจะคงเดิมไม่เปลี่ยนแปลงเสมอ',
            listAliases: ['โดเมน', 'พารามิเตอร์', 'ฟิลเตอร์', 'ลบ', 'youtube'],
            listInvalid: 'กฎการลบที่ไม่ถูกต้อง: {values}',
            suggestName: 'เสนอรายการลบของคุณ',
            suggestDesc: 'ช่วยปรับปรุงการลบที่มาพร้อมปลั๊กอินโดยเสนอพารามิเตอร์ที่ควรลบ',
            suggestAliases: ['ร่วมสร้าง', 'เสนอ', 'แชร์', 'ส่ง', 'ฟิลเตอร์'],
            suggestButton: 'ตรวจสอบและส่ง',
            testerName: 'ลองดู',
            testerDesc: 'วางลิงก์เพื่อดูผลลัพธ์ที่จัดระเบียบแล้ว',
            testerLabel: 'ลิงก์ที่จะจัดระเบียบ',
            testerEmpty: 'ลิงก์ที่จัดระเบียบแล้วจะปรากฏที่นี่'
        },

        text: {
            heading: 'การประมวลผลข้อความ',
            trimName: 'ตัดช่องว่างรอบข้าง',
            trimDesc: 'ลบบรรทัดว่างและช่องว่างที่ต้นและท้ายข้อความที่วาง',
            trimAliases: ['ช่องว่าง', 'บรรทัดว่าง', 'เว้นวรรค', 'ขึ้นบรรทัดใหม่', 'ตัดขอบ'],
            invisibleName: 'อักขระที่มองไม่เห็น',
            invisibleDesc: 'ลบช่องว่างความกว้างศูนย์และเปลี่ยนช่องว่างไม่ตัดคำให้เป็นช่องว่างปกติ',
            invisibleAliases: ['ai', 'chatgpt', 'claude', 'llm', 'unicode', 'มองไม่เห็น', 'nbsp', 'ช่องว่าง'],
            invisibleExampleStart: 'ผลลัพธ์คือ',
            invisibleExampleMiddle: 'OK',
            invisibleExampleEnd: ' แล้ว',
            invisibleExampleAfter: 'ผลลัพธ์คือ OK แล้ว',
            quotesName: 'อัญประกาศ',
            quotesDesc: 'เปลี่ยนอัญประกาศโค้งและอะพอสทรอฟีเป็นอัญประกาศตรง',
            quotesAliases: [
                'อัญประกาศ',
                'เครื่องหมายคำพูด',
                'อัญประกาศโค้ง',
                'อัญประกาศตรง',
                'อะพอสทรอฟี',
                'เครื่องหมายวรรคตอน',
                'การพิมพ์',
                'ai'
            ],
            quotesExample: '“เสร็จแล้ว” เธอบอก',
            dashesName: 'เครื่องหมายขีด',
            dashesDesc: 'เปลี่ยนเอ็นแดชและเอ็มแดชเป็นยัติภังค์',
            dashesAliases: ['ขีด', 'แดช', 'ขีดยาว', 'ขีดกลาง', 'ยัติภังค์', 'เครื่องหมายวรรคตอน', 'การพิมพ์', 'ai'],
            dashesExample: 'ผลลัพธ์ — แม้จะมีอุปสรรค — ก็ออกมาดี'
        },

        structure: {
            heading: 'โครงสร้าง',
            listNestingName: 'คงการซ้อนของรายการเมื่อวาง',
            listNestingDesc: 'วางรายการที่คัดลอกโดยคงลำดับชั้นไว้ครบ และปรับการเยื้องให้ตรงกับรายการตรงจุดที่คุณวาง',
            listNestingAliases: ['รายการ', 'ซ้อน', 'เยื้อง', 'ลำดับชั้น', 'โครงร่าง', 'หัวข้อย่อย', 'ช่องทำเครื่องหมาย', 'ต้นไม้'],
            quoteContinuationName: 'ต่อข้อความอ้างอิงแบบบล็อกเมื่อวาง',
            quoteContinuationDesc:
                'วางข้อความหลายบรรทัดลงในบรรทัดอ้างอิง โดยใส่เครื่องหมายอ้างอิงให้ทุกบรรทัด เพื่อให้ข้อความที่วางทั้งหมดยังคงอยู่ในข้อความอ้างอิงแบบบล็อกหรือบล็อกเน้น',
            quoteContinuationAliases: ['อ้างอิง', 'ข้อความอ้างอิงแบบบล็อก', 'บล็อกเน้น', 'คำคม', 'คำเตือน', 'ย่อหน้า']
        },

        custom: {
            heading: 'การประมวลผลแบบกำหนดเอง',
            pipelineName: 'ใช้ชุดคำสั่ง regex แบบกำหนดเองกับข้อความ',
            pastedText: 'ข้อความที่วาง',
            linkCleaning: 'การจัดระเบียบลิงก์',
            linkTitles: 'ชื่อเรื่องของลิงก์',
            note: 'โน้ต',
            wikiButton: 'เปิดวิกิ',
            regexButton: 'เปิดเครื่องมือทดสอบ regex',
            snippetsName: 'ชุดคำสั่งข้อความ',
            snippetsDesc: 'ใช้กับข้อความที่วางทั้งหมดก่อนดึงชื่อเรื่องของลิงก์ เปิดใช้ชุดที่ต้องการให้ทำงานเมื่อวาง',
            urlSnippetsName: 'ชุดคำสั่งลิงก์',
            urlSnippetsDesc:
                'ใช้กับลิงก์ที่วางแต่ละลิงก์หลังจากเพิ่มชื่อเรื่องแล้ว กฎจะเห็นเฉพาะลิงก์ Markdown ที่เสร็จแล้ว และปลายทางของลิงก์จะไม่เปลี่ยน',
            enabledSnippetsCount: { other: 'เปิดใช้อยู่ {count} ชุด' },
            snippetRulesCount: { other: 'กฎ {count} ข้อ' },
            invalidRulesCount: { other: '{count} บรรทัดไม่ถูกต้อง' },
            unnamedSnippet: 'ชุดคำสั่งไม่มีชื่อ',
            emptyState: 'คุณยังไม่ได้สร้างชุดคำสั่ง',
            addSnippet: 'เพิ่มชุดคำสั่ง',
            editButton: 'แก้ไขชุดคำสั่ง',
            exportName: 'ส่งออกชุดคำสั่ง',
            exportDesc: 'คัดลอกชุดคำสั่งทั้งหมดในรูปแบบแลกเปลี่ยนของวิกิ',
            exportButton: 'คัดลอกชุดคำสั่ง',
            importName: 'นำเข้าชุดคำสั่ง',
            importDesc: 'เพิ่มชุดคำสั่งจากรูปแบบแลกเปลี่ยนของวิกิ',
            previewName: 'ลองดู',
            previewDesc: 'พิมพ์ข้อความตัวอย่างเพื่อดูผลลัพธ์จากชุดคำสั่งที่เปิดใช้ทั้งหมด',
            modalPreviewDesc: 'พิมพ์ข้อความตัวอย่างเพื่อดูผลลัพธ์จากชุดคำสั่งนี้',
            previewInputLabel: 'ข้อความตัวอย่าง',
            previewEmpty: 'ข้อความที่ประมวลผลแล้วจะแสดงที่นี่',
            urlPreviewDesc: 'วางลิงก์ Markdown เพื่อดูผลลัพธ์จากชุดคำสั่งลิงก์ทุกชุดที่เปิดใช้',
            urlModalPreviewDesc: 'วางลิงก์ Markdown เพื่อดูผลลัพธ์จากชุดคำสั่งนี้',
            urlPreviewLabel: 'ตัวอย่างลิงก์ที่มีชื่อเรื่อง',
            urlPreviewEmpty: 'ลิงก์ที่ประมวลผลแล้วจะแสดงที่นี่',
            nameName: 'ชื่อ',
            rulesName: 'กฎ',
            rulesDesc: 'ใส่การแทนที่ด้วย regex ของ JavaScript หนึ่งรายการต่อบรรทัด',
            wikiPasteHint: 'คัดลอกชุดคำสั่งสำเร็จรูปจากวิกิแล้ววางลงในช่องกฎได้เลย',
            invalidLine: 'บรรทัด {line}: {value}',
            saveButton: 'บันทึก',
            recognizedSnippetsCount: { other: 'พบชุดคำสั่ง {count} ชุด' },
            recognizedRulesCount: { other: 'พบกฎ {count} ข้อ' },
            unparseableName: 'บรรทัดที่อ่านไม่ได้',
            importFallbackName: 'ชุดคำสั่งที่นำเข้า',
            defaultSnippetBoldHeadings: 'ลบตัวหนาออกจากหัวข้อ',
            defaultSnippetBlankLines: 'รวมบรรทัดว่าง',
            defaultSnippetSiteSuffixes: 'ลบชื่อเว็บไซต์ออกจากชื่อเรื่อง'
        }
    },

    imageModal: {
        title: 'ตัวเลือกรูปภาพ',
        sizeName: 'ขนาด',
        className: 'คลาส CSS',
        none: 'ไม่ต้องทำอะไร',
        apply: 'นำไปใช้',
        cancel: 'ยกเลิก'
    },

    pdfModal: {
        furniture: 'ลบเลขหน้า',
        singleParagraph: 'รวมทั้งหมดเป็นย่อหน้าเดียว',
        accents: 'ซ่อมเครื่องหมายกำกับเสียงที่หลุดออกจากตัวอักษร',
        description: 'ต่อบรรทัดที่ถูกตัดกลับเข้าด้วยกัน ซ่อมคำที่ถูกแบ่งด้วยยัติภังค์ แปลงอักษรควบเป็นตัวอักษรปกติ และลบช่องว่างส่วนเกิน',
        preview: 'แสดงตัวอย่าง'
    },

    welcome: {
        title: 'ยินดีต้อนรับสู่ Better Paste',
        intro: [
            'คัดลอกรูปภาพจาก Safari ลงห้องนิรภัยได้โดยตรง วางลิงก์โดยไม่มีพารามิเตอร์ติดตาม ต่อบรรทัดที่ถูกตัดในผลลัพธ์เทอร์มินัล และทำความสะอาดข้อความจาก AI แค่วาง ที่เหลือ Better Paste จัดการให้',
            'เคล็ดลับก่อนเริ่ม: ตั้งค่า **วางโดยไม่ประมวลผล** เป็น `Cmd+Shift+V` (`Ctrl+Shift+V` บน Windows) เพื่อให้วางเนื้อหาในคลิปบอร์ดแบบเดิมได้ทุกเมื่อ',
            'กฎแต่ละข้อมีสวิตช์ของตัวเองใน การตั้งค่า, Better Paste และคุณสมบัติ `{property}: false` จะปิดปลั๊กอินสำหรับโน้ตนั้น'
        ],
        startButton: 'เริ่มใช้งาน'
    },

    overlap: {
        title: 'Better Paste: ปลั๊กอินที่ทำงานซ้ำซ้อน',
        thanks: 'ขอบคุณที่ติดตั้งและใช้งาน Better Paste!',
        intro: {
            other: 'ตอนนี้คุณมีปลั๊กอินที่ทำงานแทบเหมือนกับ Better Paste ติดตั้งอยู่ {count} ตัว โปรดปิดใช้งานหรือถอนการติดตั้งปลั๊กอินต่อไปนี้:'
        },
        outro: 'ปิดใช้งานได้ที่ การตั้งค่า > ปลั๊กอินโดยชุมชน',
        dontRemind: 'ไม่ต้องเตือนอีก',
        button: 'เข้าใจแล้ว'
    },

    whatsNew: {
        title: 'มีอะไรใหม่ใน Better Paste',
        releaseHeading: 'รุ่น {version} ({date})',
        categoryNew: 'ใหม่',
        categoryImproved: 'ปรับปรุง',
        categoryChanged: 'เปลี่ยนแปลง',
        categoryFixed: 'แก้ไข',
        support: 'หาก Better Paste เป็นประโยชน์กับคุณ โปรดพิจารณาสนับสนุนการพัฒนา',
        coffeeButton: '☕️ เลี้ยงกาแฟ',
        thanksButton: 'ขอบคุณ!'
    }
};
