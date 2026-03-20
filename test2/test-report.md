# Test Report: Simple Task Schedule UI (test2)

- 実行日時: 2026-03-20
- テスト対象サイト: https://simple-task-schedule-384322820926.us-west1.run.app/
- Playwrightプロジェクト: test2
- ブラウザ: chromium
- 実行コマンド:
  - npx playwright test --project=chromium --reporter=html --grep 'Simple Task Schedule UI'
- 結果: 9 passed

スクリーンショット保存フォルダ:
- c:\work\test2\test2\screenshots\

---

## 1. displays the main sections and buttons

- 判定: PASS
- 説明: ページタイトルと主要要素が表示されることを確認
- スクリーンショット:
  test2-1_displays_the_main_sections_and_buttons.png

![1. Main Sections](test2/screenshots/test2-1_displays_the_main_sections_and_buttons.png)

---

## 2. opens New Task modal with fields and controls

- 判定: PASS
- 説明: New Taskボタン押下後、フォーム要素が表示されること
- スクリーンショット:
  test2-2_opens_New_Task_modal_with_fields_and_controls.png

![2. New Task Modal](test2/screenshots/test2-2_opens_New_Task_modal_with_fields_and_controls.png)

---

## 3. status and label selects contain expected options

- 判定: PASS
- 説明: StatusとLabelの選択肢が全て含まれること
- スクリーンショット:
  test2-3_status_and_label_selects_contain_expected_options.png

![3. Status/Label Options](test2/screenshots/test2-3_status_and_label_selects_contain_expected_options.png)

---

## 4. can add a task through New Task modal and task is visible

- 判定: PASS
- 説明: 一意タイトル付きタスクの追加と一覧表示確認
- スクリーンショット:
  test2-4_can_add_a_task_through_New_Task_modal_and_task_is_visible.png

![4. Add Task](test2/screenshots/test2-4_can_add_a_task_through_New_Task_modal_and_task_is_visible.png)

---

## 5. cancel button closes New Task modal without creating task

- 判定: PASS
- 説明: Cancelでタスク未追加、モーダルクローズ
- スクリーンショット:
  test2-5_cancel_button_closes_New_Task_modal_without_creating_task.png

![5. Cancel Modal](test2/screenshots/test2-5_cancel_button_closes_New_Task_modal_without_creating_task.png)

---

## 6. Save action without title should keep modal open or show validation

- 判定: PASS
- 説明: タイトル空でSaveしてもモーダル継続（バリデーション挙動）
- スクリーンショット:
  test2-6_Save_action_without_title_should_keep_modal_open_or_show_validation.png

![6. Validation](test2/screenshots/test2-6_Save_action_without_title_should_keep_modal_open_or_show_validation.png)

---

## 7. existing baseline tasks and cards are displayed in each column

- 判定: PASS
- 説明: 既存タスク4件が表示されていること
- スクリーンショット:
  test2-7_existing_baseline_tasks_and_cards_are_displayed_in_each_column.png

![7. Baseline Tasks](test2/screenshots/test2-7_existing_baseline_tasks_and_cards_are_displayed_in_each_column.png)

---

## 8. task dragging between columns

- 判定: PASS
- 説明: タスクカードのドラッグ&ドロップ移動成功
- スクリーンショット:
  test2-8_task_dragging_between_columns.png

![8. Drag & Drop](test2/screenshots/test2-8_task_dragging_between_columns.png)

---

## 9. Invite Members button click is handled without error

- 判定: PASS
- 説明: Invite Membersクリックにエラーなし
- スクリーンショット:
  test2-9_Invite_Members_button_click_is_handled_without_error.png

![9. Invite Members](test2/screenshots/test2-9_Invite_Members_button_click_is_handled_without_error.png)

---

## まとめ

- 1~9 全てPASS
- HTMLレポート: npx playwright show-report
- スクリーンショットはMarkdown埋め込みで可視化済み
