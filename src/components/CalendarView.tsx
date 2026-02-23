import { StyleSheet, Text, View } from 'react-native';
import { Calendar, DateData } from 'react-native-calendars';
import { BorderRadius, Colors, Shadows, Spacing } from '../constants/theme';
import { Task } from '../types/index';

interface CalendarViewProps {
    selectedDate: string;
    tasksByDate: Record<string, Task[]>;
    onDateSelect: (date: string) => void;
}

export const CalendarView = ({
    selectedDate,
    tasksByDate,
    onDateSelect,
}: CalendarViewProps) => {
    // Build marked dates with heatmap coloring
    const markedDates: Record<string, any> = {};

    Object.keys(tasksByDate).forEach((date) => {
        const tasks = tasksByDate[date];
        if (tasks && tasks.length > 0) {
            const allComplete = tasks.every((t) => t.progress === 100);
            const anyProgress = tasks.some((t) => t.progress > 0);

            let dotColor = Colors.calendarDot;
            if (allComplete) {
                dotColor = Colors.calendarComplete;
            } else if (anyProgress) {
                dotColor = Colors.calendarPartial;
            }

            markedDates[date] = {
                marked: true,
                dotColor,
            };
        }
    });

    // Highlight selected date
    markedDates[selectedDate] = {
        ...markedDates[selectedDate],
        selected: true,
        selectedColor: Colors.calendarSelected,
        selectedTextColor: '#fff',
    };

    return (
        <View style={styles.container}>
            <Calendar
                current={selectedDate}
                onDayPress={(day: DateData) => onDateSelect(day.dateString)}
                markedDates={markedDates}
                enableSwipeMonths
                theme={{
                    backgroundColor: 'transparent',
                    calendarBackground: 'transparent',
                    selectedDayBackgroundColor: Colors.calendarSelected,
                    selectedDayTextColor: '#fff',
                    todayTextColor: Colors.primary,
                    todayBackgroundColor: Colors.calendarToday,
                    dayTextColor: Colors.text,
                    textDisabledColor: Colors.textMuted,
                    monthTextColor: Colors.text,
                    arrowColor: Colors.primary,
                    textDayFontWeight: '500',
                    textMonthFontWeight: '700',
                    textDayHeaderFontWeight: '600',
                    textDayFontSize: 15,
                    textMonthFontSize: 18,
                    textDayHeaderFontSize: 13,
                }}
                style={styles.calendar}
            />
            {/* Legend */}
            <View style={styles.legend}>
                <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: Colors.calendarDot }]} />
                    <Text style={styles.legendText}>Planned</Text>
                </View>
                <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: Colors.calendarPartial }]} />
                    <Text style={styles.legendText}>In Progress</Text>
                </View>
                <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: Colors.calendarComplete }]} />
                    <Text style={styles.legendText}>Complete</Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.card,
        marginHorizontal: Spacing.medium,
        marginTop: Spacing.medium,
        borderRadius: BorderRadius.large,
        borderWidth: 1,
        borderColor: Colors.border,
        overflow: 'hidden',
        ...Shadows.small,
    },
    calendar: {
        borderRadius: BorderRadius.large,
    },
    legend: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: Spacing.large,
        paddingVertical: Spacing.small,
        borderTopWidth: 1,
        borderTopColor: Colors.borderLight,
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    legendDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    legendText: {
        fontSize: 11,
        color: Colors.textMuted,
        fontWeight: '500',
    },
});
