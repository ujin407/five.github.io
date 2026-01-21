document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generateBtn');
    const copyAndGoBtn = document.getElementById('copyAndGoBtn');
    const promptCard = document.getElementById('promptCard');
    const emptyState = document.getElementById('emptyState');
    const generatedPromptArea = document.getElementById('generatedPrompt');

    generateBtn.addEventListener('click', () => {
        // 1. Collect Data
        const bookTitle = document.getElementById('bookTitle').value || '지정되지 않음';
        const grade = document.getElementById('targetGrade').value;
        const objectives = document.getElementById('objectives').value || '교과 과정에 맞춘 독서 활동';
        const extraNotes = document.getElementById('extraNotes').value;

        // Radios
        const textType = document.querySelector('input[name="textType"]:checked')?.value || '알 수 없음';
        const textStructure = document.querySelector('input[name="textStructure"]:checked')?.value || '알 수 없음';

        // Checkboxes (Strategies)
        const checkedStrategies = Array.from(document.querySelectorAll('input[name="strategy"]:checked'))
            .map(cb => cb.value);

        // Checkboxes (Cognitive Strategies - Grouped by Reading Process)
        const getCheckedValues = (name) => Array.from(document.querySelectorAll(`input[name="${name}"]:checked`)).map(cb => cb.value);

        const processPre = getCheckedValues('process_pre');
        const processDuring = getCheckedValues('process_during');
        const processPost = getCheckedValues('process_post');

        const hasanyProcess = processPre.length > 0 || processDuring.length > 0 || processPost.length > 0;

        if (checkedStrategies.length === 0 && !hasanyProcess) {
            alert('독서 전략이나 인지 전략 중 하나는 꼭 선택해주세요! 🌸');
            return;
        }

        // 2. Build Prompt (Korean)
        let prompt = `당신은 초등 독서 교육 전문가입니다. 아래의 매트릭스 조건에 맞춰 가네(Gagne)의 9가지 수업 사태(9 Events of Instruction) 모형을 적용한 독서 수업 지도안을 작성해주세요.

[수업 기본 정보]
1. 대상 학년: ${grade}
2. 도서명: ${bookTitle}
3. 텍스트 종류: ${textType}
4. 텍스트 글 구조: ${textStructure}
5. 학습 목표: ${objectives}

[중점 지도 내용]
다음의 사항들을 수업의 적절한 단계(도입/전개/정리)에 반드시 반영하여 구체적인 발문과 활동을 구성해주세요.

A. 독서전략 (Reading Strategies):
${checkedStrategies.length > 0 ? checkedStrategies.map(s => `- ${s}`).join('\n') : '- (선택된 전략 없음)'}

B. 독서의 과정 및 인지전략 (Reading Process & Cognitive Strategies):
${processPre.length > 0 ? `[독서 전]\n` + processPre.map(p => `- ${p}`).join('\n') : ''}
${processDuring.length > 0 ? `[독서 중]\n` + processDuring.map(p => `- ${p}`).join('\n') : ''}
${processPost.length > 0 ? `[독서 후]\n` + processPost.map(p => `- ${p}`).join('\n') : ''}
${!hasanyProcess ? '- (선택된 인지 전략 없음)' : ''}

[추가 요청사항]
${extraNotes ? '- ' + extraNotes : '- 학생들의 흥미를 유발할 수 있는 창의적인 활동을 포함해주세요.'}
- 톤앤매너: 친절하고 구체적인 교사 말투 ("~해요", "~합시다")
- 출력 형식: 표 또는 깔끔한 마크다운 리스트 형식
- 각 단계별로 교사의 발문 예시를 포함해주세요.

위 조건을 바탕으로 상세한 지도안을 만들어주세요.`;

        // 3. Display Prompt
        generatedPromptArea.value = prompt;

        promptCard.classList.remove('hidden');
        emptyState.classList.add('hidden');

        // Scroll to view
        if (window.innerWidth <= 900) {
            promptCard.scrollIntoView({ behavior: 'smooth' });
        }
    });

    copyAndGoBtn.addEventListener('click', () => {
        const promptText = generatedPromptArea.value;

        // Copy to clipboard
        navigator.clipboard.writeText(promptText).then(() => {
            // Open ChatGPT
            window.open('https://chatgpt.com', '_blank');
        }).catch(err => {
            console.error('Failed to copy: ', err);
            alert('복사에 실패했어요. 수동으로 복사해주세요! 😢');
        });
    });
});
