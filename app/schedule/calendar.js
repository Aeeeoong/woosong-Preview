import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Tabs from '../../src/components/tabs/Tabs';

// 학사 일정 데이터
// 연도별(Key) -> 월별(Group) -> 일정 아이템(Item) 순서로 구조화되어 있습니다.
// 이렇게 하면 "2025년"을 선택했을 때 해당 연도의 데이터만 빠르게 가져올 수 있습니다.
const SCHEDULE_DATA = {
  '2025': [
    {
      month: '3월',
      items: [
        {
          id: '1',
          dateRange: '2일',
          events: [
            { id: 'e1', title: '1학기 개강', type: 'highlight' },
            { id: 'e2', title: '입학식', type: 'default' },
          ],
        },
      ],
    },
    {
      month: '4월',
      items: [
        {
          id: '2',
          dateRange: '20~24일',
          events: [
            { id: 'e3', title: '1학기 중간고사 기간', type: 'highlight' },
          ],
        },
      ],
    },
    {
      month: '5월',
      items: [
        {
          id: '3',
          dateRange: '5일',
          events: [
            { id: 'e4', title: '어린이날 (공휴일)', type: 'highlight' },
          ],
        },
        {
          id: '4',
          dateRange: '15일',
          events: [
            { id: 'e5', title: '개교기념일', type: 'highlight' },
            { id: 'e6', title: '스승의 날 행사', type: 'default' },
          ],
        },
      ],
    },
    {
      month: '6월',
      items: [
        {
          id: '5',
          dateRange: '15~19일',
          events: [
            { id: 'e7', title: '1학기 기말고사 기간', type: 'highlight' },
            { id: 'e8', title: '하계 방학 시작', type: 'default' },
          ],
        },
      ],
    },
    {
      month: '8월',
      items: [
        {
          id: '6',
          dateRange: '17~21일',
          events: [
            { id: 'e9', title: '2학기 수강신청 기간', type: 'default' },
          ],
        },
      ],
    },
    {
      month: '9월',
      items: [
        {
          id: '7',
          dateRange: '1일',
          events: [
            { id: 'e10', title: '2학기 개강', type: 'highlight' },
          ],
        },
      ],
    },
    {
      month: '10월',
      items: [
        {
          id: '8',
          dateRange: '20~24일',
          events: [
            { id: 'e11', title: '2학기 중간고사 기간', type: 'highlight' },
          ],
        },
      ],
    },
    {
      month: '12월',
      items: [
        {
          id: '9',
          dateRange: '15~19일',
          events: [
            { id: 'e12', title: '2학기 기말고사 기간', type: 'highlight' },
            { id: 'e13', title: '동계 방학 시작', type: 'default' },
          ],
        },
      ],
    },
  ],
  '2026': [
    {
      month: '1월',
      items: [
        {
          id: '10',
          dateRange: '1일',
          events: [
            { id: 'e14', title: '신정 (공휴일)', type: 'highlight' },
          ],
        },
      ],
    },
    {
      month: '2월',
      items: [
        {
          id: '11',
          dateRange: '10~14일',
          events: [
            { id: 'e15', title: '1학기 수강신청 기간', type: 'default' },
            { id: 'e16', title: '신입생 오리엔테이션', type: 'default' },
          ],
        },
        {
          id: '12',
          dateRange: '20일',
          events: [
            { id: 'e17', title: '학위수여식 (졸업식)', type: 'highlight' },
          ],
        },
      ],
    },
    {
      month: '3월',
      items: [
        {
          id: '13',
          dateRange: '2일',
          events: [
            { id: 'e18', title: '1학기 개강', type: 'highlight' },
          ],
        },
      ],
    },
  ],
};

export default function ScheduleCalendarScreen() {
  // 현재 선택된 연도를 관리하는 상태 (기본값: 2025)
  const [selectedYear, setSelectedYear] = useState('2025');

  const yearTabs = [
    { key: '2025', label: '2025' },
    { key: '2026', label: '2026' },
  ];

  // 선택된 연도에 해당하는 일정 데이터만 가져옵니다.
  // 만약 데이터가 없다면 빈 배열([])을 반환하여 에러를 방지합니다.
  const currentSchedules = SCHEDULE_DATA[selectedYear] || [];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {/* 
          Tabs 컴포넌트 재사용 
          - 기본 스타일을 덮어쓰기 위해 커스텀 스타일 Props를 전달합니다.
          - tabItemStyle: 개별 탭의 배경색, 패딩 등
          - tabActiveItemStyle: 활성화된 탭의 강조 스타일 (파란색 배경)
        */}
        <Tabs
          items={yearTabs}
          activeKey={selectedYear}
          onChange={setSelectedYear}
          containerStyle={styles.tabContainer}
          tabItemStyle={styles.tabItem}
          tabActiveItemStyle={styles.tabActiveItem}
          tabLabelStyle={styles.tabLabel}
          tabActiveLabelStyle={styles.tabActiveLabel}
        />
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {/* 
          월별 그룹(monthGroup)을 순회하며 렌더링합니다.
          구조: [월 타이틀] -> [일정 리스트]
        */}
        {currentSchedules.map((monthGroup, index) => (
          <View key={index} style={styles.monthSection}>
            <Text style={styles.monthTitle}>{`${selectedYear}년 ${monthGroup.month}`}</Text>
            
            {monthGroup.items.map((item) => (
              <View key={item.id} style={styles.scheduleRow}>
                {/* 왼쪽: 날짜 영역 */}
                <View style={styles.dateColumn}>
                  <Text style={styles.dateText}>{item.dateRange}</Text>
                </View>

                {/* 구분선 */}
                <View style={styles.divider} />

                {/* 오른쪽: 일정 목록 영역 */}
                <View style={styles.eventsColumn}>
                  {item.events.map((event) => (
                    <View key={event.id} style={styles.eventItem}>
                      <View style={[styles.bullet, event.type === 'highlight' && styles.bulletHighlight]} />
                      <Text style={styles.eventTitle}>{event.title}</Text>
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F4F6',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  // 커스텀 탭 스타일
  tabContainer: {
    backgroundColor: 'transparent', // 회색 배경 제거
    padding: 0,
    justifyContent: 'flex-start', // 왼쪽 정렬
    gap: 10, // 탭 사이 간격
  },
  tabItem: {
    flex: 0, // flex: 1 제거하여 내용물 크기만큼만 차지하게 함
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: '#fff',
  },
  tabActiveItem: {
    backgroundColor: '#1d4ed8', // 진한 파란색 (이미지와 유사)
    shadowColor: 'transparent', // 그림자 제거
  },
  tabLabel: {
    fontSize: 16,
    color: '#374151',
    fontWeight: '400',
  },
  tabActiveLabel: {
    color: '#ffffff',
    fontWeight: '700',
  },
  // 일정 리스트 스타일
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 24,
    paddingTop: 10,
  },
  monthSection: {
    marginBottom: 16,
  },
  monthTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 12,
  },
  scheduleRow: {
    flexDirection: 'row',
    marginBottom: 12,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
  },
  dateColumn: {
    width: 70,
    alignItems: 'flex-start',
    paddingTop: 2,
  },
  dateText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
  },
  divider: {
    width: 2,
    backgroundColor: '#f3f4f6', // 연한 회색 구분선
    marginHorizontal: 16,
  },
  eventsColumn: {
    flex: 1,
    gap: 10, // 이벤트 간 간격
  },
  eventItem: {
    flexDirection: 'row',
    alignItems: 'flex-start', // 텍스트가 길어질 경우를 대비해 상단 정렬
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#d1d5db', // 기본 회색 불릿
    marginTop: 8, // 텍스트 높이에 맞춰 조정
    marginRight: 10,
  },
  bulletHighlight: {
    backgroundColor: '#ff6b6b', // 강조색 (붉은색)
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1f2937',
    lineHeight: 22,
    flex: 1,
  },
});

