ROUTE AVEC PARAMS
****************

    1. départ
    **********
    const route = useRoute<any>();
    
    useEffect(() => {
        if (route.params?.reportedPostId) {
        console.log('Post reporté:', route.params.reportedPostId);
        }
    }, [route.params]);
    
    navigation.navigate('post-report', { postId: postId, currentUser: currentUser });
    
    2. arrivé

     navigation.navigate('main', {
          screen: 'home',
          params: {
            reportedPostId: postId,
          },
        });