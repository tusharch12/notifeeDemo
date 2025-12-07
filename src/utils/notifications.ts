import notifee, { AndroidImportance, AndroidCategory, AndroidStyle } from '@notifee/react-native';

export async function onDisplayNotification() {
    // Request permissions (required for iOS)
    await notifee.requestPermission();

    // Create a channel (required for Android)
    const channelId = await notifee.createChannel({
        id: 'default',
        name: 'Default Channel',
        importance: AndroidImportance.HIGH,
    });

    // Display a notification
    await notifee.displayNotification({
        title: 'Background Action Test',
        body: 'Press the button to trigger a background job.',
        android: {
            channelId,
            importance: AndroidImportance.HIGH,
            actions: [
                {
                    title: 'Run Background Job',
                    pressAction: {
                        id: 'background-job',
                        launchActivity: 'default',
                    },
                },
                {
                    title: 'Dismiss & Job',
                    pressAction: {
                        id: 'dismiss-job',
                        launchActivity: 'default',
                    },
                }
            ],
        },
    });
}

export async function displayNotificationWithBackgroundAction() {
    await notifee.requestPermission();

    const channelId = await notifee.createChannel({
        id: 'background-actions',
        name: 'Background Actions',
        importance: AndroidImportance.HIGH,
    });

    await notifee.displayNotification({
        title: 'Background Task',
        body: 'Tap "Execute" to run a job without opening the app.',
        android: {
            channelId,
            // autoCancel: false, // Reverted to allow dismissal
            pressAction: {
                id: 'default',
            },
            actions: [
                {
                    title: 'Execute',
                    pressAction: {
                        id: 'execute_background',
                        // launchActivity: 'default', // Omitted to try and keep in background, but default is to open.
                    },
                },
            ],
        },
    });
}

export async function scheduleNotification() {
    await notifee.requestPermission();

    const channelId = await notifee.createChannel({
        id: 'scheduled',
        name: 'Scheduled Notifications',
        importance: AndroidImportance.HIGH,
    });

    const date = new Date(Date.now());
    date.setSeconds(date.getSeconds() + 15);

    // Create a time-based trigger
    const trigger = {
        type: 0, // TimestampTrigger
        timestamp: date.getTime(), // fire at the provided date
    };

    await notifee.createTriggerNotification(
        {
            title: 'Scheduled Notification',
            body: 'This notification was scheduled 15 seconds ago.',
            android: {
                channelId,
                // autoCancel: false,
                pressAction: {
                    id: 'default',
                },
                actions: [
                    {
                        title: 'Execute',
                        pressAction: {
                            id: 'execute_background',
                        },
                    },
                ],
            },
        },
        trigger,
    );
    console.log('Notification scheduled for 15 seconds from now.');
}
