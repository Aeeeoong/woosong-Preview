import React from 'react';

import BoardList from './BoardList';
import { DUMMY_INFORMATION_POSTS } from '../../data/informationBoard';

/**
 * 정보광장 게시판 목록 컴포넌트
 * - BoardList 공통 컴포넌트를 사용하여 정보광장 데이터를 표시
 * - 홈 화면의 Board 컴포넌트 내부 탭으로 사용됨
 */
export default function InformationBoard() {
  return <BoardList data={DUMMY_INFORMATION_POSTS} routePath="/board/information/[id]" />;
}
