import React from 'react';

import BoardList from './BoardList';
import { DUMMY_NOTICE_POSTS } from '../../data/noticeBoard';

/**
 * 공지사항 게시판 목록 컴포넌트
 * - BoardList 공통 컴포넌트를 사용하여 공지사항 데이터를 표시
 * - 홈 화면의 Board 컴포넌트 내부 탭으로 사용됨
 */
export default function NoticeBoard() {
  return <BoardList data={DUMMY_NOTICE_POSTS} routePath="/board/notice/[id]" />;
}
